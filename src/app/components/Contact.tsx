import { useState } from "react";
import type { FormEvent as ReactFormEvent } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [contactStatus, setContactStatus] = useState("");

  const sendContactEmail = (event: ReactFormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");
    const mailto = `mailto:jordannares21@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setContactStatus(
      "Your email app is opening with the message ready to send.",
    );
    window.location.href = mailto;
  };

  return (
    <footer className="portfolio-panel site-footer section-reveal" id="contact">
      <div className="section-content footer-content">
        <div className="contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">Start a conversation</p>
            <motion.a
              className="footer-email"
              href="mailto:jordannares21@gmail.com"
              whileHover={{ x: 8 }}
            >
              jordannares21@gmail.com <ArrowUpRight size={32} />
            </motion.a>
          </div>
          <form className="contact-form" onSubmit={sendContactEmail}>
            <div className="form-row">
              <label>
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>
            </div>
            <label>
              <span>Subject</span>
              <input
                type="text"
                name="subject"
                placeholder="Project inquiry"
                required
              />
            </label>
            <label>
              <span>Message</span>
              <textarea
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                required
              />
            </label>
            <motion.button
              className="contact-submit"
              type="submit"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              Send message <ArrowUpRight size={20} />
            </motion.button>
            <p className="contact-status" role="status" aria-live="polite">
              {contactStatus}
            </p>
          </form>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Jordan Nares</span>
          <div>
            <a
              href="https://www.behance.net/jordannare4f81"
              target="_blank"
              rel="noopener noreferrer"
            >
              Behance
            </a>
            <a
              href="https://www.instagram.com/designar21/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/in/jordan-nares-55084810a/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
