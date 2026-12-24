import { useState } from "react";
import { motion } from "framer-motion";
// Instagram, GitHub aur WhatsApp ke brand icons import kar rahe hain.
import { FaInstagram, FaGithub, FaWhatsapp } from "react-icons/fa";
import {
  Mail,
  Send,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import "./Contact.css";

// Web3Forms access key .env file se aati hai (VITE_WEB3FORMS_KEY).
// Key na ho to form email par fallback karta hai.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

// Public email address (email account create hone ke baad yehi use hoga).
const CONTACT_EMAIL = "theloopofr.official@gmail.com";

// Contact form ka initial data.
const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  botcheck: "",
};

// Social media links yahan define kar rahe hain.
const socialLinks = [
  {
    name: "Instagram",
    username: "@theloopof_r",
    icon: <FaInstagram size={21} />,
    link: "https://www.instagram.com/theloopof_r/",
  },
  {
    name: "GitHub",
    username: "PracticeWithRaza",
    icon: <FaGithub size={21} />,
    link: "https://github.com/PracticeWithRaza",
  },
];

function Contact() {
  // Form ki values, sending state aur status message manage kar rahe hain.
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  // Input change hone par uski value update hogi.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Form submit: message Web3Forms ke zariye email par jata hai.
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Honeypot field bhari ho to bot hai. Chup chap rukh jao.
    if (formData.botcheck) return;

    if (sending) return;

    // Values ke aage peechay ki space hata kar clean karo.
    const cleanData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    if (!cleanData.name || !cleanData.email || !cleanData.subject || !cleanData.message) {
      setStatus({ type: "error", text: "Please fill in all fields." });
      return;
    }

    // Agar Web3Forms key nahi hai to FormSubmit.co fallback use karo.
    // Pehli submission par recipient email par ek confirmation aati hai;
    // confirm hone ke baad submissions direct email par aayengi.
    if (!WEB3FORMS_KEY) {
      setSending(true);
      setStatus({ type: "", text: "" });

      try {
        const response = await fetch(
         // Purana activated FormSubmit token use kar rahe hain.
            "https://formsubmit.co/ajax/40f78306d3e336c96e570b4a2202204e",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: cleanData.name,
              email: cleanData.email,
              subject: `Portfolio: ${cleanData.subject}`,
              message: cleanData.message,
              _captcha: "false",
            }),
          }
        );

        const result = await response.json();

        if (result.success === "true" || result.success === true) {
          setStatus({
            type: "success",
            text: "Message sent successfully. I will get back to you soon.",
          });
          setFormData(initialForm);
        } else {
          setStatus({
            type: "error",
            text:
              result.message ||
              `Message could not be sent. Please email me at ${CONTACT_EMAIL}.`,
          });
        }
      } catch {
        setStatus({
          type: "error",
          text: `Network error. Please email me directly at ${CONTACT_EMAIL}.`,
        });
      } finally {
        setSending(false);
      }
      return;
    }

    setSending(true);
    setStatus({ type: "", text: "" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio: ${cleanData.subject}`,
          from_name: "The Loop of R Website",
          name: cleanData.name,
          email: cleanData.email,
          replyto: cleanData.email,
          message: cleanData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({
          type: "success",
          text: "Message sent successfully. I will get back to you soon.",
        });
        setFormData(initialForm);
      } else {
        setStatus({
          type: "error",
          text: result.message || "Message could not be sent. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Check your internet and try again.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact-section" id="contact">

      {/* Contact section ka heading. */}
      <motion.div
        className="contact-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="contact-label">HAVE A PROJECT IN MIND?</span>

        <h2>
          Let's Build Something <span>Amazing.</span>
        </h2>

        <p>
          Have an idea, collaboration or just want to connect?
          I'd love to hear from you.
        </p>
      </motion.div>

      {/* Contact information aur form ka main layout. */}
      <div className="contact-container">

        {/* Left side par contact information. */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-small-label">GET IN TOUCH</span>

          <h3>
            Let's Start a <span>Conversation.</span>
          </h3>

          <p>
            Whether it's a software idea, creative collaboration,
            business opportunity or simply a friendly conversation,
            feel free to reach out.
          </p>

          {/* Email contact card: click karne par mail app khulega. */}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="contact-method email-contact"
          >
            <div className="contact-method-icon">
              <Mail size={22} />
            </div>

            <div>
              <span>EMAIL</span>
              <h4>{CONTACT_EMAIL}</h4>
              <p>Click to send an email.</p>
            </div>

            <ArrowUpRight size={20} />
          </a>

          {/* WhatsApp contact card: click karne par direct chat open hogi. */}
          <a
            href="https://wa.me/923493620324?text=Hi%2C%20I%20want%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="contact-method whatsapp-contact"
          >
            <div className="contact-method-icon whatsapp-icon">
              <FaWhatsapp size={24} />
            </div>

            <div>
              <span>WHATSAPP</span>
              <h4>Let's Chat on WhatsApp</h4>
              <p>Discuss your next project directly.</p>
            </div>

            <ArrowUpRight size={20} />
          </a>

          {/* Social media links automatically generate honge. */}
          <div className="contact-socials">
            {socialLinks.map((social) => (
              <a
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                key={social.name}
              >
                {social.icon}

                <div>
                  <span>{social.name}</span>
                  <p>{social.username}</p>
                </div>

                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>

          {/* Availability indicator. */}
          <div className="contact-availability">
            <span className="availability-dot"></span>
            <span>OPEN TO NEW IDEAS & COLLABORATIONS</span>
          </div>
        </motion.div>

        {/* Right side par contact form. */}
        <motion.div
          className="contact-form-wrapper"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-form-heading">
            <MessageCircle size={23} />

            <div>
              <h3>Send Me a Message</h3>
              <p>Let's discuss your next idea.</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            {/* Name aur email ke input fields. */}
            <div className="contact-input-row">
              <div className="contact-field">
                <label htmlFor="contact-name">YOUR NAME</label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  maxLength={80}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">YOUR EMAIL</label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  maxLength={120}
                  required
                />
              </div>
            </div>

            {/* Subject field. */}
            <div className="contact-field">
              <label htmlFor="contact-subject">SUBJECT</label>

              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="What's this about?"
                value={formData.subject}
                onChange={handleChange}
                maxLength={120}
                required
              />
            </div>

            {/* Message textarea. */}
            <div className="contact-field">
              <label htmlFor="contact-message">YOUR MESSAGE</label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about your idea..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                maxLength={3000}
                required
              ></textarea>
            </div>

            {/* Honeypot field: bots isay bharte hain, insaan nahi dekhte. */}
            <input
              type="text"
              name="botcheck"
              className="contact-honeypot"
              value={formData.botcheck}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            {/* Form submission button. */}
            <button
              type="submit"
              className="contact-submit-btn"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Message"}
              <Send size={18} />
            </button>

            {/* User ko form ki current status batate hain. */}
            {status.text && (
              <p className={`contact-status ${status.type}`} role="status">
                {status.text}
              </p>
            )}

          </form>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;
