"use client";

import { useState } from "react";
import { contactContent } from "@/data/siteContent";

export function ContactSection() {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [serviceType, setServiceType] = useState("Industrial & Commercial Tiling");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) return;
    setSubmitted(true);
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

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form__row">
            <div className="field-group">
              <label htmlFor="enquiry-name">Your name</label>
              <input
                id="enquiry-name"
                name="name"
                type="text"
                required
                className="field-input"
                placeholder="Full name or company"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSubmitted(false);
                }}
              />
            </div>

            <div className="field-group">
              <label htmlFor="enquiry-contact">Email or telephone</label>
              <input
                id="enquiry-contact"
                name="contactInfo"
                type="text"
                required
                className="field-input"
                placeholder="name@domain.no or +47 ..."
                value={contactInfo}
                onChange={(e) => {
                  setContactInfo(e.target.value);
                  setSubmitted(false);
                }}
              />
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="enquiry-service">Primary discipline</label>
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
              <option value="Specialist Feature Tiling">
                Specialist Feature Tiling
              </option>
              <option value="Bathroom Renovations">Bathroom Renovations</option>
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="enquiry-message">Project outline</label>
            <textarea
              id="enquiry-message"
              name="message"
              required
              className="field-input"
              placeholder="Location in Norway, approximate area or room count, preferred timeline..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setSubmitted(false);
              }}
            />
          </div>

          <div>
            <button type="submit" className="btn-primary btn-primary--inverted">
              Send project enquiry
            </button>
          </div>

          {submitted && (
            <div className="form-feedback" role="status" aria-live="polite">
              Prototype confirmation: Your enquiry for {serviceType} from{" "}
              {name} has been captured in this preview. Live form delivery will
              be wired to the company email before launch.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
