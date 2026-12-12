"use client";

import { useState } from "react";
import { contactContent } from "@/data/siteContent";

interface FieldErrors {
  name?: string;
  contactInfo?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [serviceType, setServiceType] = useState("Industrial & Commercial Tiling");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [submittedService, setSubmittedService] = useState<string | null>(null);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name or company name.";
    }
    const trimmedContact = contactInfo.trim();
    if (!trimmedContact) {
      nextErrors.contactInfo = "Please provide an email address or phone number.";
    } else if (
      trimmedContact.includes("@") &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact)
    ) {
      nextErrors.contactInfo = "Please enter a valid email address.";
    } else if (
      !trimmedContact.includes("@") &&
      trimmedContact.replace(/[^\d]/g, "").length < 8
    ) {
      nextErrors.contactInfo =
        "Please enter a valid phone number (at least 8 digits) or email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        "Please share a short outline of your project (at least 10 characters).";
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
                <label htmlFor="enquiry-name">Your name</label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "enquiry-name-error" : undefined}
                  className="field-input"
                  placeholder="Full name or company"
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
                <label htmlFor="enquiry-contact">Email or telephone</label>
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
                  placeholder="name@domain.no or +47 ..."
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
              <label htmlFor="enquiry-service">Project Type</label>
              <select
                id="enquiry-service"
                name="serviceType"
                className="field-input"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
              >
                <option value="Industrial & Commercial Tiling">
                  Industrial &amp; Commercial Tiling
                </option>
                <option value="Residential Tiling">Residential Tiling</option>
                <option value="Bespoke & Feature Tiling">
                  Bespoke &amp; Feature Tiling
                </option>
                <option value="Bathroom Renovations">
                  Bathroom Renovations
                </option>
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="enquiry-message">Project outline</label>
              <textarea
                id="enquiry-message"
                name="message"
                required
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "enquiry-message-error" : undefined
                }
                className="field-input"
                placeholder="Location in Oslo & Akershus, approximate area or room count, preferred timeline..."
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
                {isSubmitting ? "Sending enquiry…" : "Send project enquiry"}
              </button>
            </div>

            {submittedName && (
              <div className="form-feedback" role="status" aria-live="polite">
                Thank you, {submittedName}. Your enquiry regarding{" "}
                {submittedService} has been received — we will respond shortly
                via email or phone to discuss your project.
              </div>
            )}
          </form>

          <p className="contact-privacy">
            Your details are used solely to respond to your project enquiry.
          </p>
        </div>
      </div>
    </section>
  );
}
