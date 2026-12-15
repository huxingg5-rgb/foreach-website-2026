"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { articleInquiryCopy, articlePrivacyHref, type ArticleInquiryLocale } from "@/data/resources/technical-articles/article-inquiry-copy";
import {
  trackBeginInquiry, trackFormStart, trackInquiryFieldFilled, trackInquirySubmitError,
  trackLeadGenerated, type InquiryErrorType, type InquiryFieldName,
} from "@/lib/analytics/track-event";
import { isArticleInquiryEmail, submitTechnicalArticleInquiry } from "@/lib/inquiry/technical-article-inquiry";
import { addBookingFiles, BOOKING_ATTACHMENT_ACCEPT, formatBookingFileSize } from "../news/exhibition/booking-submit";
import form from "../news/exhibition/ExhibitionBookingAside.module.css";
import styles from "./ArticleInquiryForm.module.css";

const fields = [
  { name: "name", type: "text", autoComplete: "name", max: 100 },
  { name: "company", type: "text", autoComplete: "organization", max: 160 },
  { name: "email", type: "email", autoComplete: "email", max: 254 },
  { name: "phone", type: "text", autoComplete: "tel", max: 100 },
] as const;

const errorTypes = {
  invalid: "validation_error",
  network: "network_error",
  rate_limit: "rate_limit",
  attachment: "attachment_error",
  failed: "api_error",
} as const;

type Props = {
  locale: ArticleInquiryLocale;
  articleTitle: string;
  productType?: string;
  productName?: string;
  messagePlaceholder?: string;
};

export default function ArticleInquiryForm({ locale, articleTitle, productType, productName, messagePlaceholder }: Props) {
  const copy = articleInquiryCopy[locale];
  const started = useRef(false);
  const filled = useRef(new Set<InquiryFieldName>());
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [invalid, setInvalid] = useState<{ field: string; text: string } | null>(null);
  const [notice, setNotice] = useState<{ tone: "success" | "error"; text: string } | null>(null);

  function analytics() {
    return {
      locale, formId: "technical_article_inquiry_form", formType: "general_inquiry",
      sourceSection: window.matchMedia("(width > 900px)").matches
        ? "technical_article_right_rail" : "technical_article_end",
    };
  }

  function start() {
    if (started.current) return;
    started.current = true;
    trackBeginInquiry({ ...analytics(), productCategory: productType });
    trackFormStart(analytics());
  }

  function record(field: InquiryFieldName) {
    start();
    if (filled.current.has(field)) return;
    filled.current.add(field);
    trackInquiryFieldFilled({ ...analytics(), field });
  }

  function fail(text: string, errorType: InquiryErrorType, submissionStage = "client_validation") {
    setNotice({ tone: "error", text });
    trackInquirySubmitError({ ...analytics(), errorType, submissionStage });
  }

  function chooseFiles(event: ChangeEvent<HTMLInputElement>) {
    const result = addBookingFiles(files, Array.from(event.target.files ?? []));
    event.target.value = "";
    setFiles(result.files);
    if (result.files.length > files.length) record("attachments");
    if (result.rejected) {
      fail(copy.errors.attachment, "attachment_error");
    } else {
      setNotice(null);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setNotice(null);
    const element = event.currentTarget;
    const values = new FormData(element);
    const read = (key: string) => String(values.get(key) ?? "").trim();
    for (const { name } of fields) {
      if (name === "phone") continue;
      const input = element.elements.namedItem(name) as HTMLInputElement;
      if (!read(name) || (name === "email" && (!input.validity.valid || !isArticleInquiryEmail(read(name))))) {
        setInvalid({ field: name, text: copy.required[name] });
        input.focus();
        trackInquirySubmitError({ ...analytics(), errorType: "validation_error", submissionStage: "client_validation" });
        return;
      }
    }
    setInvalid(null);
    setBusy(true);
    const result = await submitTechnicalArticleInquiry({
      name: read("name"), company: read("company"), email: read("email"),
      phone: read("phone"), message: read("message"), locale, articleTitle, productType, productName,
      currentUrl: window.location.origin + window.location.pathname,
    }, files);
    setBusy(false);
    if (!result.ok) {
      fail(copy.errors[result.reason], errorTypes[result.reason], "api_submit");
      return;
    }
    trackLeadGenerated({ ...analytics(), productCategory: productType });
    element.reset();
    setFiles([]);
    started.current = false;
    filled.current.clear();
    setNotice({ tone: "success", text: copy.success(result.referenceId) });
  }

  return (
    <aside className={styles.rail} data-article-inquiry aria-labelledby="article-inquiry-title">
      <div className={`${form.card} ${styles.panel}`}>
        <p id="article-inquiry-title" className={form.heading}>{copy.title}</p>
        <form className={form.body} method="post" onFocus={start} onSubmit={submit} noValidate aria-busy={busy}
          onInput={() => { if (notice) setNotice(null); }}>
          {fields.map(field => (
            <label key={field.name} className={form.field}>
              <span className={form.label}>{copy[field.name]}{field.name !== "phone" && <em aria-hidden="true">*</em>}</span>
              <input className={form.input} name={field.name} type={field.type} autoComplete={field.autoComplete}
                placeholder={copy[`${field.name}Placeholder`]} maxLength={field.max} required={field.name !== "phone"} disabled={busy}
                aria-invalid={invalid?.field === field.name || undefined}
                aria-describedby={invalid?.field === field.name ? "article-field-error" : undefined}
                onChange={() => { if (invalid?.field === field.name) setInvalid(null); }}
                onBlur={e => { if (e.target.value.trim()) record(field.name); }} />
              {invalid?.field === field.name &&
                <span id="article-field-error" role="alert" data-tone="error" className={form.notice}>{invalid.text}</span>}
            </label>
          ))}
          <label className={form.field}>
            <span className={form.label}>{copy.message}</span>
            <textarea className={form.textarea} name="message" rows={6} maxLength={1000} disabled={busy}
              placeholder={messagePlaceholder ?? copy.messagePlaceholder} onBlur={e => { if (e.target.value.trim()) record("message"); }} />
          </label>
          <div className={form.attach}>
            <label className={form.fileButton} data-disabled={busy || undefined}>
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M13.5 6.5 7.7 12.3a1.6 1.6 0 0 0 2.3 2.3l6.1-6.1a3.2 3.2 0 0 0-4.5-4.5L5.4 10.2a4.8 4.8 0 0 0 6.8 6.8l4.3-4.3"
                  stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {copy.attach}
              <input type="file" multiple accept={BOOKING_ATTACHMENT_ACCEPT} disabled={busy}
                aria-describedby="article-file-limit" onChange={chooseFiles} />
            </label>
            <span id="article-file-limit" className={form.fileTip}>{copy.attachTip}</span>
            {files.length > 0 && <ul className={form.fileList}>
              {files.map((file, index) => (
                <li key={`${file.name}-${file.size}-${file.lastModified}`}>
                  <span className={form.fileName} title={file.name}>{file.name}</span>
                  <span className={form.fileSize}>{formatBookingFileSize(file.size)}</span>
                  <button type="button" aria-label={`${copy.removeFile} ${file.name}`} disabled={busy}
                    onClick={() => { setFiles(files.filter((_, i) => i !== index)); setNotice(null); }}>×</button>
                </li>
              ))}
            </ul>}
          </div>
          <button type="submit" className={form.submit} disabled={busy}>{busy ? copy.submitting : copy.submit}</button>
          <p className={form.notice} data-tone={notice?.tone} role="status" aria-live="polite">{notice?.text}</p>
          <span className={form.fileTip}>
            {copy.privacyBefore}<a href={articlePrivacyHref(locale)} target="_blank" rel="noopener noreferrer">{copy.privacyLink}</a>{copy.privacyAfter}
          </span>
        </form>
      </div>
    </aside>
  );
}
