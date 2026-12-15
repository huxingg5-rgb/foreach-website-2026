import { articleInquiryCopy, type ArticleInquiryLocale } from "@/data/resources/technical-articles/article-inquiry-copy";

type ArticleInquiryFields = {
  locale: ArticleInquiryLocale;
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  articleTitle: string;
  currentUrl: string;
  productType?: string;
  productName?: string;
};

type ArticleInquiryResult =
  | { ok: true; referenceId: string }
  | { ok: false; reason: "invalid" | "network" | "rate_limit" | "attachment" | "failed" };

export function isArticleInquiryEmail(email: string) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export async function submitTechnicalArticleInquiry(
  fields: ArticleInquiryFields,
  files: readonly File[],
  send: typeof fetch = fetch,
): Promise<ArticleInquiryResult> {
  const name = fields.name.trim();
  const company = fields.company.trim();
  const email = fields.email.trim();
  if (!name || !company || !isArticleInquiryEmail(email)) return { ok: false, reason: "invalid" };

  const body = new FormData();
  const copy = articleInquiryCopy[fields.locale];
  // The general inquiry email includes the page URL and message, but has no article title field.
  const values = {
    formType: "general_inquiry",
    locale: fields.locale,
    name, company, email,
    phone: fields.phone.trim(),
    requestType: copy.requestType,
    currentUrl: fields.currentUrl,
    message: [copy.source(fields.articleTitle), fields.message.trim()].filter(Boolean).join("\n\n"),
  };
  for (const [key, value] of Object.entries(values)) body.append(key, value);
  if (fields.productType?.trim()) body.append("productType", fields.productType.trim());
  if (fields.productName?.trim()) body.append("productName", fields.productName.trim());
  for (const file of files) body.append("attachments", file, file.name);

  let response: Response;
  try {
    response = await send("/api/inquiry/submit/", { method: "POST", body });
  } catch {
    return { ok: false, reason: "network" };
  }
  if (response.status === 429) return { ok: false, reason: "rate_limit" };
  const data = await response.json().catch(() => null);
  if (response.ok && data?.success === true && typeof data.referenceId === "string" && data.referenceId) {
    return { ok: true, referenceId: data.referenceId };
  }
  if (response.status === 413 || String(data?.error).includes("attachment")) {
    return { ok: false, reason: "attachment" };
  }
  if (["name_required", "company_required", "invalid_email"].includes(data?.error)) {
    return { ok: false, reason: "invalid" };
  }
  return { ok: false, reason: "failed" };
}
