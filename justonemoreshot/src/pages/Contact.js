import React, { useState } from "react";
import emailjs from "@emailjs/browser";
//import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs.send(
      "service_htj5w1c", 
      "template_cx2clsw",
      { from_name: form.name, from_email: form.email,reply_to: form.email  , message: form.message },
      "coK937GuEgq-b3umE"
    )
    .then(() => {
      alert("Message Sent Successfully ✅");
      setForm({ name: "", email: "", message: "" });
    })
    .catch((error) => {
      console.error(error);
      alert("Failed to send ❌");
    });
  };

  return (
    <div className="contact-page-wrapper">
      <div className="contact-overlay"></div>
      
      <div className="contact-card">
        <div className="contact-header">
          <p className="contact-pretitle">Let's Connect</p>
          <h1>Get In Touch</h1>
          <div className="accent-line"></div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <textarea
              name="message"
              placeholder="How can I help you?"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;