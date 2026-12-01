import { useState } from "react";
import emailjs from "@emailjs/browser";
import { useForm } from "react-hook-form";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const [contactStatus, setContactStatus] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const sendContactEmail = async (values: ContactFormValues) => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setContactStatus(
        "The contact form is not configured yet. Please try again later.",
      );
      return;
    }

    setContactStatus("");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name.trim(),
          reply_to: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          to_email: "jordannares21@gmail.com",
        },
        { publicKey },
      );

      setContactStatus("Your message was sent successfully.");
      reset();
    } catch (error) {
      console.error("EmailJS contact form submission failed:", error);
      setContactStatus(
        "We couldn't send your message. Please try again later.",
      );
    }
  };

  return (
    <footer className="portfolio-panel site-footer section-reveal" id="contact">
      <div className="section-content footer-content">
        <div className="contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">Start a conversation</p>
            <h3>Let’s work together to create something great.</h3>
            {/* <motion.a
              className="footer-email"
              href="mailto:jordannares21@gmail.com"
              whileHover={{ x: 8 }}
            >
              jordannares21@gmail.com <ArrowUpRight size={32} />
            </motion.a> */}
          </div>
          <form
            className="contact-form"
            onSubmit={handleSubmit(sendContactEmail)}
            noValidate
          >
            <div className="form-row">
              <label>
                <span>Name</span>
                <input
                  type="text"
                  {...register("name", {
                    required: "Please enter your name.",
                    maxLength: {
                      value: 100,
                      message: "Name must be 100 characters or fewer.",
                    },
                  })}
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <span className="contact-field-error" role="alert">
                    {errors.name.message}
                  </span>
                )}
              </label>
              <label>
                <span>Email</span>
                <input
                  type="email"
                  {...register("email", {
                    required: "Please enter your email address.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address.",
                    },
                  })}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && (
                  <span className="contact-field-error" role="alert">
                    {errors.email.message}
                  </span>
                )}
              </label>
            </div>
            <label>
              <span>Subject</span>
              <input
                type="text"
                {...register("subject", {
                  required: "Please enter a subject.",
                  maxLength: {
                    value: 150,
                    message: "Subject must be 150 characters or fewer.",
                  },
                })}
                placeholder="Project inquiry"
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && (
                <span className="contact-field-error" role="alert">
                  {errors.subject.message}
                </span>
              )}
            </label>
            <label>
              <span>Message</span>
              <textarea
                {...register("message", {
                  required: "Please enter a message.",
                  maxLength: {
                    value: 5000,
                    message: "Message must be 5,000 characters or fewer.",
                  },
                })}
                rows={5}
                placeholder="Tell me about your project..."
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && (
                <span className="contact-field-error" role="alert">
                  {errors.message.message}
                </span>
              )}
            </label>
            <motion.button
              className="contact-submit"
              type="submit"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send message"}{" "}
              <ArrowUpRight size={20} />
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
