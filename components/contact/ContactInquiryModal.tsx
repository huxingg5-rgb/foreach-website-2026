"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ContactInquiryForm from "@/components/contact/ContactInquiryForm";
import ConfiguratorButton from "@/components/products/configurator/ConfiguratorButton";
import type { ContactPageData } from "@/data/contact-cooperation";
import type { LocaleCode } from "@/lib/i18n";
import { inquiryModalCopy } from "@/data/contact-cooperation/inquiry-modal.copy";
import type { QuickQuote } from "@/data/contact-cooperation/quick-quote";
import styles from "./ContactInquiryModal.module.css";

type ContactInquiryModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onDraftStart?: () => void;
  onComplete?: () => void;
  data: ContactPageData;
  locale: LocaleCode | "de" | "it" | "hi";
  initialValues?: { requestType?: string; productType?: string };
  quickQuote?: QuickQuote;
  analyticsSourceSection?: string;
};

export default function ContactInquiryModal({
  isOpen, onClose, onDraftStart, onComplete, data, locale, initialValues,
  analyticsSourceSection, quickQuote,
}: ContactInquiryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const { title, description, closeLabel } = inquiryModalCopy[locale];
  const [quoteSent, setQuoteSent] = useState(false);
  const dismiss = quoteSent && onComplete ? onComplete : onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    const previousFocus = document.activeElement;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousPadding = root.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      root.style.paddingRight = `${parseFloat(getComputedStyle(root).paddingRight) + scrollbarWidth}px`;
    }
    // The native top layer makes the background inert and avoids clipping by page layout.
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });

    return () => {
      dialog.close();
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPadding;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  if (typeof document === "undefined") return null;

  // Avoid inheriting banner-specific descendant styles from the trigger's page.
  return createPortal(
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      data-quick-quote={quickQuote ? "true" : undefined}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
          'button, input:not([type="hidden"]), select, textarea, summary, a[href], [tabindex]',
        )).filter((element) => !element.matches(":disabled") && element.tabIndex >= 0 && element.getClientRects().length > 0);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) dismiss();
      }}
    >
      <header className={styles.header}>
        <div>
          <h2 id={titleId}>{quickQuote?.title ?? title}</h2>
          <p id={descriptionId}>{quickQuote?.description ?? description}</p>
        </div>
        {quickQuote ? (
          <ConfiguratorButton ref={closeRef} variant="close" data-request-action="close" aria-label={closeLabel} onClick={dismiss} />
        ) : (
          <button ref={closeRef} className={styles.contactClose} type="button" aria-label={closeLabel} onClick={dismiss}>
            <svg
              viewBox="0 0 20 20"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              focusable="false"
              aria-hidden="true"
            >
              <path d="M5 5L15 15M15 5L5 15" />
            </svg>
          </button>
        )}
      </header>
      <div className={styles.body}>
        <ContactInquiryForm
          data={data}
          quickQuote={quickQuote}
          onSubmitted={quickQuote ? () => setQuoteSent(true) : undefined}
          idPrefix={quickQuote ? titleId : undefined}
          initialValues={initialValues}
          variant="modal"
          onSuccessClose={onComplete ?? onClose}
          onDraftStart={onDraftStart}
          analyticsSourceSection={analyticsSourceSection}
        />
      </div>
    </dialog>,
    document.body,
  );
}
