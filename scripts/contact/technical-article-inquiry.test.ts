import assert from "node:assert/strict";
import { test } from "node:test";
import { articleInquiryCopy, articlePrivacyHref } from "../../data/resources/technical-articles/article-inquiry-copy";
import { submitTechnicalArticleInquiry } from "../../lib/inquiry/technical-article-inquiry";

const fields = {
  locale: "zh-CN" as const,
  name: "测试访客",
  company: "示例仪器公司",
  email: "test@example.invalid",
  phone: "010-00000000",
  message: "内径 3.2 mm 的硅胶管如何选配？",
  articleTitle: "常见的宝塔接头有哪些？5种连接方式及应用场景",
  currentUrl: "https://example.invalid/resources/technical-articles/common-hose-barb-fittings/",
  productType: "接头",
  productName: "宝塔接头",
};

test("article inquiry sends the article, product and files through the general inquiry form", async () => {
  const files = [
    new File(["drawing"], "port.pdf", { type: "application/pdf" }),
    new File(["photo"], "tube.png", { type: "image/png" }),
  ];
  const requests: Request[] = [];
  const send: typeof fetch = async (input, init) => {
    const url = input instanceof Request ? input : new URL(input, fields.currentUrl);
    requests.push(new Request(url, init));
    return Response.json({ success: true, referenceId: "AB1234CD5678" });
  };

  const result = await submitTechnicalArticleInquiry(fields, files, send);
  assert.deepEqual(result, { ok: true, referenceId: "AB1234CD5678" });
  assert.equal(requests.length, 1);
  const [request] = requests;
  assert.equal(request.method, "POST");
  assert.equal(request.url, "https://example.invalid/api/inquiry/submit/");
  assert.match(request.headers.get("content-type") ?? "", /^multipart\/form-data; boundary=/);
  const data = await request.formData();
  assert.equal(data.get("formType"), "general_inquiry");
  assert.equal(data.get("locale"), "zh-CN");
  for (const key of ["name", "company", "email", "phone", "currentUrl", "productName", "productType"] as const) {
    assert.equal(data.get(key), fields[key], key);
  }
  const message = data.get("message");
  assert(typeof message === "string" && message.includes(fields.articleTitle) && message.includes(fields.message));
  for (const [key, value] of data) {
    if (typeof value === "string") assert.doesNotMatch(key + " " + value, /medica|event_booking/i);
  }
  const attachments = data.getAll("attachments");
  assert.equal(attachments.length, files.length);
  for (const [index, attachment] of attachments.entries()) {
    assert(attachment instanceof File);
    assert.equal(attachment.name, files[index].name);
    assert.equal(await attachment.text(), await files[index].text());
  }
});

for (const locale of ["zh-CN", "en", "es", "fr", "ko", "ru", "de", "it", "hi"] as const) {
  test(`${locale} keeps the actual article and language without assuming a product`, async () => {
    const copy = articleInquiryCopy[locale];
    const prefix = locale === "zh-CN" ? "" : `/${locale}`;
    const currentUrl = `https://example.invalid${prefix}/resources/technical-articles/example/`;
    assert.equal(articlePrivacyHref(locale), `${prefix}/privacy-policy/`);
    assert.match(copy.success("REF123"), /REF123/);
    const requests: FormData[] = [];
    const result = await submitTechnicalArticleInquiry({
      locale, currentUrl, articleTitle: "Example article", name: "Example", company: "Example Co",
      email: fields.email, message: "", phone: "",
    }, [], async (_, init) => {
      if (init?.body instanceof FormData) requests.push(init.body);
      return Response.json({ success: true, referenceId: "REF123" });
    });
    assert.deepEqual(result, { ok: true, referenceId: "REF123" });
    assert.equal(requests.length, 1);
    const [data] = requests;
    assert.equal(data.get("formType"), "general_inquiry");
    assert.equal(data.get("locale"), locale);
    assert.equal(data.get("currentUrl"), currentUrl);
    assert.equal(data.get("requestType"), copy.requestType);
    assert.match(String(data.get("message")), /Example article/);
    assert.equal(data.has("productType"), false);
    assert.equal(data.has("productName"), false);
    if (locale !== "zh-CN") {
      assert.doesNotMatch([JSON.stringify(copy), data.get("message"), copy.success("REF123")].join(" "), /[\u4e00-\u9fff]/u);
    }
  });
}

test("blank required fields and invalid email addresses never reach the transport", async () => {
  let attempts = 0;
  for (const invalid of [{ name: " " }, { company: "  " }, { email: "missing-domain@" }]) {
    const result = await submitTechnicalArticleInquiry({ ...fields, ...invalid }, [], async () => {
      attempts++;
      return Response.json({ success: false });
    });
    assert.deepEqual(result, { ok: false, reason: "invalid" });
  }
  assert.equal(attempts, 0);
});

for (const [status, error, reason] of [
  [429, "too_many_requests", "rate_limit"],
  [413, "attachments_total_too_large", "attachment"],
  [200, "submit_failed", "failed"],
] as const) {
  test(`article inquiry rejects unsuccessful HTTP ${status} responses`, async () => {
    const result = await submitTechnicalArticleInquiry(fields, [], async () =>
      Response.json({ success: false, error }, { status }));
    assert.deepEqual(result, { ok: false, reason });
  });
}

test("article inquiry reports an offline request without claiming success", async () => {
  const result = await submitTechnicalArticleInquiry(fields, [], async () => {
    throw new TypeError("offline");
  });
  assert.deepEqual(result, { ok: false, reason: "network" });
});
