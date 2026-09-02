import { useState } from "react";
import { Link } from "react-router-dom";

const FAQ_ITEMS = [
  {
    q: "Is PyKids free to use?",
    a: "Yes — the core lessons and playground are completely free while PyKids is in early access.",
  },
  {
    q: "What age is PyKids for?",
    a: "PyKids is designed for children roughly ages 7–12, though curious younger or older kids enjoy it too.",
  },
  {
    q: "Do I need to install Python?",
    a: "Nope — everything runs right in the browser. Code you write is safely executed by the PyKids server.",
  },
  {
    q: "Can parents track progress?",
    a: "Yes, the Profile page shows XP, badges, and completed lessons, and a parent dashboard is planned.",
  },
  {
    q: "Is my child's data safe?",
    a: "PyKids never asks children for personal information beyond a username, and all data handling follows child-safety best practices.",
  },
  {
    q: "Can I use PyKids on a tablet?",
    a: "Absolutely — PyKids is fully responsive and works great on desktop, tablet, and mobile.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="wrap section faq-shell">
      <div className="section-head">
        <span className="eyebrow">FAQ</span>
        <h1>Frequently asked questions</h1>
        <p>Everything parents and kids ask us before their first lesson.</p>
      </div>

      <div className="accordion">
        {FAQ_ITEMS.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={item.q} className={`accordion-item card${open ? " open" : ""}`}>
              <button
                className="accordion-trigger"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
              >
                <span>{item.q}</span>
                <span className="accordion-icon">+</span>
              </button>
              <div className="accordion-panel">
                <p style={{ marginBottom: 0 }}>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="section-head" style={{ marginTop: 40 }}>
        <p>
          Still have a question? Pixel and the team are happy to help.{" "}
          <Link to="/contact" className="btn btn-accent btn-sm" style={{ marginTop: 12 }}>
            Contact us
          </Link>
        </p>
      </div>
    </div>
  );
}
