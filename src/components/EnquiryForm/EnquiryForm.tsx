import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./EnquiryForm.css";
import type { EnquiryFormData, EnquiryFormProps } from "../../types/enquiry";
import { initialEnquiryFormData } from "../../data/enquiryData";
import { FORMSUBMIT_ENDPOINT } from "../../config/formSubmit";
import FormSubmitFields from "../FormSubmitFields/FormSubmitFields";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      render: (container: HTMLElement, options: { sitekey: string; callback: () => void; "expired-callback": () => void }) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";
const noop = () => {};

const EnquiryForm: React.FC<EnquiryFormProps> = (props) => {
  const isInline = props.variant === "inline";
  const isOpen = isInline || props.isOpen;
  const onClose = isInline ? noop : props.onClose;
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState<EnquiryFormData>(initialEnquiryFormData);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const captchaContainer = useRef<HTMLDivElement>(null);
  const captchaWidgetId = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen || !captchaContainer.current || captchaWidgetId.current !== null) return;

    let cancelled = false;
    let interval: number | undefined;
    const renderWidget = () => {
      if (cancelled || !window.grecaptcha || !captchaContainer.current || captchaWidgetId.current !== null) return;
      window.grecaptcha.ready(() => {
        if (cancelled || !window.grecaptcha || !captchaContainer.current || captchaWidgetId.current !== null) return;
        captchaWidgetId.current = window.grecaptcha.render(captchaContainer.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: () => setCaptchaVerified(true),
          "expired-callback": () => setCaptchaVerified(false),
        });
      });
    };

    if (window.grecaptcha) {
      renderWidget();
    } else {
      let script = document.querySelector<HTMLScriptElement>('script[src="https://www.google.com/recaptcha/api.js?render=explicit"]');
      if (!script) {
        script = document.createElement("script");
        script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      interval = window.setInterval(() => {
        if (window.grecaptcha) {
          window.clearInterval(interval);
          renderWidget();
        }
      }, 100);
      script.addEventListener("error", () => { if (interval !== undefined) window.clearInterval(interval); }, { once: true });
    }

    return () => {
      cancelled = true;
      if (interval !== undefined) window.clearInterval(interval);
      if (captchaWidgetId.current !== null) {
        window.grecaptcha?.reset(captchaWidgetId.current);
        captchaWidgetId.current = null;
        setCaptchaVerified(false);
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || isInline) return;

    const { body, documentElement } = document;
    const previousBodyOverflow = body.style.overflow;
    const previousRootOverflow = documentElement.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    body.style.overflow = "hidden";
    documentElement.style.overflow = "hidden";
    firstInputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) return;

      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      body.style.overflow = previousBodyOverflow;
      documentElement.style.overflow = previousRootOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, isInline, onClose]);

  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleEnquirySubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Block the native POST until the existing reCAPTCHA is solved; otherwise FormSubmit receives it.
    if (!captchaVerified) {
      event.preventDefault();
      return;
    }
    // Google's widget injects a token textarea into the form; keep it out of the email table.
    event.currentTarget.querySelector<HTMLTextAreaElement>('[name="g-recaptcha-response"]')?.setAttribute("disabled", "");
  };

  if (!isOpen) return null;

  const formContent = (
    <div
      className="enquiry-form__container flex flex-column"
      ref={dialogRef}
      role={isInline ? undefined : "dialog"}
      aria-modal={isInline ? undefined : true}
      aria-labelledby={isInline ? "contact-enquiry-form-title" : "enquiry-form-title"}
      tabIndex={isInline ? undefined : -1}
    >
      {!isInline && (
        <button type="button" className="enquiry-form__close" onClick={onClose} aria-label="Close enquiry form">
          ×
        </button>
      )}

      <h2 className="enquiry-form__title" id={isInline ? "contact-enquiry-form-title" : "enquiry-form-title"}>
        {isInline ? "Contact Form" : "Enquiry Form"}
      </h2>
      <div className="enquiry-form__underline" />

      <form className="enquiry-form__form flex flex-column" action={FORMSUBMIT_ENDPOINT} method="POST" onSubmit={handleEnquirySubmit}>
        <FormSubmitFields formName="Enquiry Form" />
        {props.variant === "inline" && props.showLastName ? (
          <div className="enquiry-form__name-row">
            <input ref={firstInputRef} className="enquiry-form__input" type="text" name="name" placeholder="First Name" value={formData.name} onChange={handleInputChange} required />
            <input className="enquiry-form__input" type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleInputChange} required />
          </div>
        ) : (
          <input ref={firstInputRef} className="enquiry-form__input" type="text" name="name" placeholder="Name" value={formData.name} onChange={handleInputChange} required />
        )}
        <input className="enquiry-form__input" type="tel" name="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleInputChange} required />
        <input className="enquiry-form__input" type="email" name="email" placeholder="Email ID" value={formData.email} onChange={handleInputChange} required />
        <select className="enquiry-form__input" name="course" value={formData.course} onChange={handleInputChange} required>
          <option value="" disabled>Select a course</option>
          <option value="CSE">Computer Science and Engineering (CSE)</option>
          <option value="ISE">Information Science and Engineering (ISE)</option>
          <option value="AIML">Artificial Intelligence and Machine Learning (AI&amp;ML)</option>
          <option value="AI & DS">Artificial Intelligence and Data Science (AI &amp; DS)</option>
          <option value="CSD">Computer Science and Design (CSD)</option>
        </select>
        <textarea className="enquiry-form__textarea" name="notes" placeholder="Notes" rows={5} value={formData.notes} onChange={handleInputChange} />

        <label className="enquiry-form__terms flex flex-align-start">
          <input type="checkbox" name="Accepted Terms" value="Yes" checked={acceptedTerms} onChange={(event) => setAcceptedTerms(event.target.checked)} required />
          <span>By clicking submit you are agreeing to our terms and conditions and privacy policy.</span>
        </label>

        <div className="enquiry-form__bottom flex flex-align-center flex-justify-between">
          <div className="enquiry-form__captcha flex flex-align-center flex-one">
            <div ref={captchaContainer} />
          </div>
          <button type="submit" className="enquiry-form__submit">Submit</button>
        </div>
        {!captchaVerified && <p className="enquiry-form__captcha-message" role="status">Complete the reCAPTCHA before submitting.</p>}
      </form>
    </div>
  );

  if (isInline) {
    return <div className="enquiry-form enquiry-form--inline">{formContent}</div>;
  }

  return createPortal(
    <div className="enquiry-form" role="presentation" onMouseDown={handleOverlayClick}>
      {formContent}
    </div>,
    document.body
  );
};

export default EnquiryForm;
