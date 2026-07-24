import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { api, ApiError } from "../api/client";

const OFFICE = [
  { icon: "📍", label: "Address", value: "128 Curiosity Lane, Suite 4, Learnville, CA 90210" },
  { icon: "✉️", label: "Email", value: "hello@pykids.example" },
  { icon: "📞", label: "Phone", value: "(555) 019-2837" },
  { icon: "🕐", label: "Hours", value: "Mon–Fri, 9am–5pm PT" },
];

const MINI_FAQ = [
  {
    q: "Is PyKids free to use?",
    a: "Yes — the core lessons and playground are completely free while PyKids is in early access.",
  },
  {
    q: "What age is PyKids for?",
    a: "PyKids is designed for children roughly ages 7–12, though curious younger or older kids enjoy it too.",
  },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await api.contact({ name, email, message });
      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Couldn't send that — try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="wrap section">
      <div className="section-head">
        <span className="eyebrow">Contact</span>
        <h1>We'd love to hear from you</h1>
        <p>Questions, feedback, or just want to say hi to Pixel? Send us a message.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-form-card card fade-up">
          {success && <div className="form-success">Thanks! Pixel got your message and we'll reply soon. 🐾</div>}
          {error && <div className="form-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
              {submitting ? "Sending…" : "Submit"}
            </button>
          </form>
        </div>

        <div>
          <div className="office-grid fade-up" style={{ animationDelay: "0.08s" }}>
            {OFFICE.map((item) => (
              <div key={item.label} className="office-item card">
                <span className="office-icon">{item.icon}</span>
                <div>
                  <strong>{item.label}</strong>
                  <p style={{ margin: 0 }}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="card fade-up" style={{ padding: 24, marginTop: 16, animationDelay: "0.16s" }}>
            <h3>Quick answers</h3>
            {MINI_FAQ.map((item) => (
              <div key={item.q} style={{ marginBottom: 14 }}>
                <strong>{item.q}</strong>
                <p style={{ margin: "4px 0 0" }}>{item.a}</p>
              </div>
            ))}
            <Link to="/faq" className="btn btn-ghost btn-sm">
              See the full FAQ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
