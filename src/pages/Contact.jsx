import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Mail, MapPin, Phone, Send, CheckCircle2, MessageCircle } from "lucide-react";
import { useCms } from "../context/CmsContext";

export default function Contact() {
  const routerLocation = useLocation();
  const prefillProperty = routerLocation.state?.propertyTitle || "";
  const prefillSlug = routerLocation.state?.propertySlug || "";

  const { siteConfig, submitInquiry } = useCms();
  const contact = siteConfig.contact;

  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setSubmitting(true);
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const phone = data.get("phone");
    const email = data.get("email");
    const message = data.get("message");
    const propertyTitle = data.get("propertyTitle") || prefillProperty || "General Enquiry";

    try {
      // Save directly into the CMS leads database
      await submitInquiry({
        name,
        phone,
        email,
        message,
        propertyTitle,
        propertySlug: prefillSlug
      });

      setSubmittedData({ name, phone, email, message, propertyTitle });
      setSent(true);
    } catch (err) {
      console.error("Inquiry submission error:", err);
    } finally {
      setSubmitting(false);
    }
  }

  const telUrl = `tel:${contact.primaryPhone?.replace(/[^0-9+]/g, "")}`;
  const mailUrl = `mailto:${contact.primaryEmail}`;
  const waUrl = `https://wa.me/${contact.whatsappPhone?.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    `Hello Openland Links Ltd, I have submitted an enquiry regarding: ${submittedData?.propertyTitle || prefillProperty || "land opportunities"}.`
  )}`;

  return (
    <section className="page">
      <div className="container">
        <div className="simple-hero">
          <div className="eyebrow">Get in touch</div>
          <h1>Let's talk about your next property.</h1>
          <p>
            Call, WhatsApp or visit our Kombani office. For a property enquiry, fill in the form and our team will get in touch with you immediately.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h2>Visit or contact us</h2>
            
            <a href={telUrl}>
              <Phone /> 
              <span>
                <small>Call or WhatsApp</small>
                {contact.primaryPhone}
              </span>
            </a>

            <a href={mailUrl}>
              <Mail /> 
              <span>
                <small>Email</small>
                {contact.primaryEmail}
              </span>
            </a>

            <div>
              <MapPin /> 
              <span>
                <small>Office Location</small>
                {contact.address}
              </span>
            </div>

            {contact.officeHours && (
              <div style={{ marginTop: "12px", fontSize: "13px", color: "var(--muted)" }}>
                <strong>Hours: </strong> {contact.officeHours}
              </div>
            )}

            <img src="/assets/happyfriday.jpg" alt="Openland Links" />
          </div>

          <form className="contact-form" onSubmit={submit}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "30px 10px" }}>
                <CheckCircle2 size={48} style={{ color: "var(--green2)", margin: "0 auto 16px" }} />
                <h2 style={{ fontSize: "24px", margin: "0 0 10px" }}>Enquiry Received!</h2>
                <p style={{ color: "var(--muted)", lineHeight: "1.6" }}>
                  Thank you <strong>{submittedData?.name}</strong>. Your message regarding <em>{submittedData?.propertyTitle}</em> has been sent to our Kombani property team.
                </p>

                <div style={{ marginTop: "24px", display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
                  <a href={waUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                    <MessageCircle size={16} /> Continue on WhatsApp
                  </a>
                  <button type="button" className="btn btn-outline" onClick={() => setSent(false)}>
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <>
                <label>
                  Full Name *
                  <input name="name" required placeholder="e.g. John Doe" />
                </label>

                <div className="form-row">
                  <label>
                    Phone Number *
                    <input name="phone" required placeholder="e.g. 0700 625 682" />
                  </label>
                  <label>
                    Email Address
                    <input name="email" type="email" placeholder="you@example.com" />
                  </label>
                </div>

                {prefillProperty && (
                  <label>
                    Property of Interest
                    <input name="propertyTitle" defaultValue={prefillProperty} readOnly style={{ background: "#eef3ef" }} />
                  </label>
                )}

                <label>
                  What are you looking for? *
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us about the land location, size (acres/plots), budget or site visit date you have in mind."
                  />
                </label>

                <button className="btn btn-primary" type="submit" disabled={submitting}>
                  <Send /> {submitting ? "Sending..." : "Send Enquiry"}
                </button>

                <p className="form-note">
                  Your enquiry will be saved into our priority CRM queue and attended to promptly.
                </p>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
