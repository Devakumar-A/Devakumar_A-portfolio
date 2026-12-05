import { useState, useRef } from "react";

export function ContactForm({ embedded = false }) {
  const formRef = useRef(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSending, setIsSending] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);

    // Ensure emailjs is loaded
    const emailjs = window.emailjs;
    if (!emailjs) {
      alert("Email service is currently unavailable. Please reach me directly via email.");
      setIsSending(false);
      return;
    }

    emailjs.sendForm(
      "service_hv8gpts",
      "template_wx6mfn9",
      formRef.current
    )
    .then(() => {
      // Show Success Overlay
      setShowSuccess(true);
      
      // Reset Form State
      setFormData({ name: "", email: "", message: "" });
      setIsSending(false);

      // Auto hide overlay after 4.5s
      setTimeout(() => {
        setShowSuccess(false);
      }, 4500);
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      alert("Failed to send message. Please try again or email me directly.");
      setIsSending(false);
    });
  };

  const formCard = (
    <div className={embedded ? "subpage-contact-card" : "contact-right glass"}>
      <form
        ref={formRef}
        id="contact-form"
        className={embedded ? "subpage-contact-form" : "contact-form"}
        onSubmit={handleSubmit}
      >
        <div className={embedded ? "subpage-field" : undefined}>
          {embedded && <label htmlFor="cf-name">Name</label>}
          <input
            id={embedded ? "cf-name" : undefined}
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className={embedded ? "subpage-field" : undefined}>
          {embedded && <label htmlFor="cf-email">Email</label>}
          <input
            id={embedded ? "cf-email" : undefined}
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className={embedded ? "subpage-field" : undefined}>
          {embedded && <label htmlFor="cf-message">Message</label>}
          <textarea
            id={embedded ? "cf-message" : undefined}
            name="message"
            placeholder="Your Message"
            rows={embedded ? "5" : "4"}
            value={formData.message}
            onChange={handleInputChange}
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className={embedded ? "subpage-btn subpage-btn--primary" : "btn primary"}
          disabled={isSending}
        >
          {isSending ? "Sending..." : "Send Message →"}
        </button>
      </form>

      {/* Success Overlay Panel */}
      {showSuccess && (
        <div className={embedded ? "subpage-contact-success" : "contact-success"} id="contactSuccess" role="status" aria-live="polite">
          <svg className="success-svg" viewBox="0 0 52 52" aria-hidden="true">
            <circle className="success-circle" cx="26" cy="26" r="25"></circle>
            <path className="success-check" d="M14 27 L22 35 L38 18"></path>
          </svg>

          <h3>Message Sent!</h3>
          <p>I’ll get back to you shortly.</p>
        </div>
      )}

      <div className={embedded ? "subpage-contact-alt" : "contact-alt"}>
        <span>or reach me directly at </span>
        <a href="mailto:devak9391@gmail.com">devak9391@gmail.com</a>
      </div>
    </div>
  );

  if (embedded) {
    return formCard;
  }

  return (
    <section id="contact" className="contact-section">
      <div className="section-container contact-container">
        {/* Left Info Column */}
        <div className="contact-left">
          <h2>Let’s <span className="accent">Connect</span></h2>

          <p className="contact-intro">
            Got an idea, opportunity, or just want to say hello?
            I’m always open to meaningful conversations and collaborations.
          </p>

          <div className="contact-highlights">
            <div className="contact-pill">💡 Ideas</div>
            <div className="contact-pill">🤝 Collaboration</div>
            <div className="contact-pill">🚀 Projects</div>
            <div className="contact-pill">📩 Queries</div>
          </div>
        </div>

        {/* Right Form Card */}
        {formCard}
      </div>
    </section>
  );
}
export default ContactForm;
