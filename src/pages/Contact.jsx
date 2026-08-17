import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Property enquiry — ${data.get("name")}`);
    const body = encodeURIComponent(`Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\n\nMessage:\n${data.get("message")}`);
    window.location.href = `mailto:Tukolinks@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="page">
      <div className="container">
        <div className="simple-hero"><div className="eyebrow">Get in touch</div><h1>Let's talk about your next property.</h1><p>Call, WhatsApp or visit our Kombani office. For a property enquiry, use the form and we will help you with the next step.</p></div>
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Visit or contact us</h2>
            <a href="tel:+254700625682"><Phone /> <span><small>Call or WhatsApp</small>0700 625 682</span></a>
            <a href="mailto:Tukolinks@gmail.com"><Mail /> <span><small>Email</small>Tukolinks@gmail.com</span></a>
            <div><MapPin /> <span><small>Office</small>Palm Beach Hospital Building, Kombani — Kwa Mzee Hamis</span></div>
            <img src="/assets/happyfriday.jpg" alt="Openland Links" />
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label>Name<input name="name" required placeholder="Your name" /></label>
            <div className="form-row"><label>Phone<input name="phone" required placeholder="0700..." /></label><label>Email<input name="email" type="email" placeholder="you@example.com" /></label></div>
            <label>What are you looking for?<textarea name="message" required rows="6" placeholder="Tell us about the land, location, size or budget you have in mind." /></label>
            <button className="btn btn-primary" type="submit"><Send /> Send enquiry</button>
            {sent && <p className="form-note">Your email app should open with the enquiry prepared. If it does not, call or WhatsApp us directly.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
