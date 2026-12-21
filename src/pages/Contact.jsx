import { useState, useEffect } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    document.title = "Contact — ShopEase";
    return () => {
      document.title = "ShopEase";
    };
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("Please fill Name, Email and Message");
      setSuccess("");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Please enter a correct email");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("✅ Message sent successfully! Hum jald reply karenge.");
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <div className="section">
      <h2>Contact Us</h2>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="info-card">
            <h3>📍 Address</h3>
            <p>Main Shahrah-e-Faisal, Karachi</p>
          </div>
          <div className="info-card">
            <h3>📞 Phone</h3>
            <p>0300-1234567</p>
          </div>
          <div className="info-card">
            <h3>✉️ Email</h3>
            <p>support@shopease.pk</p>
          </div>
          <div className="info-card">
            <h3>🕐 Timing</h3>
            <p>Mon - Sat, 9 AM to 9 PM</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={form.message}
            onChange={handleChange}
          ></textarea>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <button type="submit" className="hero-btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;