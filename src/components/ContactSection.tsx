"use client";

import { useState } from "react";
import { SiteDictionary } from "@/data/siteContent";

interface FieldErrors {
  name?: string;
  contactInfo?: string;
  message?: string;
}

interface ContactSectionProps {
  contactContent: SiteDictionary["contactContent"];
  projectTypes: string[];
}

export function ContactSection({
  contactContent,
  projectTypes,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [serviceType, setServiceType] = useState(projectTypes[0] ?? "");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [submittedService, setSubmittedService] = useState<string | null>(null);

  const { form } = contactContent;

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (!name.trim()) {
      nextErrors.name = form.errors.nameRequired;
    }
    const trimmedContact = contactInfo.trim();
    if (!trimmedContact) {
      nextErrors.contactInfo = form.errors.contactRequired;
    } else if (
      trimmedContact.includes("@") &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact)
    ) {
      nextErrors.contactInfo = form.errors.emailInvalid;
    } else if (
      !trimmedContact.includes("@") &&
      trimmedContact.replace(/[^\d]/g, "").length < 8
    ) {
      nextErrors.contactInfo = form.errors.contactInvalid;
    }
    if (message.trim().length < 10) {
      nextErrors.message = form.errors.outlineTooShort;
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedName(null);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const capturedName = name.trim();
    const capturedService = serviceType;

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedName(capturedName);
      setSubmittedService(capturedService);
      setName("");
      setContactInfo("");
      setMessage("");
    }, 450);
  };

  const clearFieldError = (field: keyof FieldErrors) => {
    setSubmittedName(null);
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const updated = { ...prev };
      delete updated[field];
      return updated;
    });
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="tile-lines-dark" aria-hidden="true" />
      <div className="wrap contact__grid">
        <div className="contact__left">
          <h2 id="contact-heading" className="type-head">
            {contactContent.headingLine1}
            <br />
            {contactContent.headingLine2}
          </h2>

          <p className="type-lead contact__intro">{contactContent.intro}</p>

          <div className="contact__details">
            <div className="contact__detail-item">
              <span className="contact__detail-label">
                {contactContent.serviceAreaLabel}
              </span>
              <span className="contact__detail-value">
                {contactContent.serviceAreaValue}
              </span>
            </div>
            <div className="contact__detail-item">
              <span className="contact__detail-label">
                {contactContent.emailLabel}
              </span>
              <a
                href={`mailto:${contactContent.emailValue}`}
                className="contact__detail-value contact__detail-link"
              >
                {contactContent.emailValue}
              </a>
            </div>
            <div className="contact__detail-item">
              <span className="contact__detail-label">
                {contactContent.phoneLabel}
              </span>
              <a
                href={`tel:${contactContent.phoneValue.replace(/\s+/g, "")}`}
                className="contact__detail-value contact__detail-link"
              >
                {contactContent.phoneValue}
              </a>
            </div>
          </div>
        </div>

        <div className="contact__form-col">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form__row">
              <div className="field-group">
                <label htmlFor="enquiry-name">{form.nameLabel}</label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "enquiry-name-error" : undefined}
                  className="field-input"
                  placeholder={form.namePlaceholder}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearFieldError("name");
                  }}
                />
                {errors.name && (
                  <p id="enquiry-name-error" className="field-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="enquiry-contact">{form.contactLabel}</label>
                <input
                  id="enquiry-contact"
                  name="contactInfo"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.contactInfo)}
                  aria-describedby={
                    errors.contactInfo ? "enquiry-contact-error" : undefined
                  }
                  className="field-input"
                  placeholder={form.contactPlaceholder}
                  value={contactInfo}
                  onChange={(e) => {
                    setContactInfo(e.target.value);
                    clearFieldError("contactInfo");
                  }}
                />
                {errors.contactInfo && (
                  <p
                    id="enquiry-contact-error"
                    className="field-error"
                    role="alert"
                  >
                    {errors.contactInfo}
                  </p>
                )}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="enquiry-service">{form.projectTypeLabel}</label>
              <select
                id="enquiry-service"
                name="serviceType"
                className="field-input"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
              >
                {projectTypes.map((typeTitle) => (
                  <option key={typeTitle} value={typeTitle}>
                    {typeTitle}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="enquiry-message">{form.outlineLabel}</label>
              <textarea
                id="enquiry-message"
                name="message"
                required
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "enquiry-message-error" : undefined
                }
                className="field-input"
                placeholder={form.outlinePlaceholder}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearFieldError("message");
                }}
              />
              {errors.message && (
                <p
                  id="enquiry-message-error"
                  className="field-error"
                  role="alert"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <div>
              <button
                type="submit"
                className="btn-primary btn-primary--inverted"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? form.submittingLabel : form.submitLabel}
              </button>
            </div>

            {submittedName && (
              <div className="form-feedback" role="status" aria-live="polite">
                {form.confirmationPrefix} {submittedName}
                {form.confirmationMiddle} {submittedService}{" "}
                {form.confirmationSuffix}
              </div>
            )}
          </form>

          <p className="contact-privacy">{form.privacyNotice}</p>
        </div>
      </div>
    </section>
  );
}
