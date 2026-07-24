import { useState } from "react";
import { Link } from "react-router-dom";
import CodeEditor from "../components/CodeEditor";
import Mascot from "../components/Mascot";
import type { MascotMood } from "../components/Mascot";

const WHY = [
  {
    icon: "🦊",
    title: "A friend who reacts",
    body: "Pixel reads your output and responds instantly, so every run feels like a real conversation.",
  },
  {
    icon: "🧩",
    title: "Bite-sized lessons",
    body: "Six short lessons take kids from their first print statement to writing real functions.",
  },
  {
    icon: "🏅",
    title: "Progress that shows",
    body: "XP, badges, and a profile page keep motivation high lesson after lesson.",
  },
];

export default function Home() {
  const [message, setMessage] = useState("Hi! I'm Pixel. Type some code and press Run!");
  const [mood, setMood] = useState<MascotMood>("idle");

  function handleMascotLine(line: string, ok: boolean) {
    setMessage(line);
    setMood(ok ? "excited" : "confused");
  }

  return (
    <>
      <section className="hero wrap">
        <div className="home-grid">
          <div className="hero-left">
            <Mascot message={message} mood={mood} />
            <div className="hero-welcome fade-up">
              <h1>Learn Python with a friend by your side</h1>
              <p>
                PyKids turns your first lines of code into a conversation with Pixel the fox. Type
                it, run it, and watch Pixel react in real time.
              </p>
              <div className="mini-badges">
                <span className="pill pill-easy">🐣 Beginner friendly</span>
                <span className="pill pill-medium">🎮 Learn by playing</span>
              </div>
            </div>
          </div>

          <div className="hero-right fade-up" style={{ animationDelay: "0.1s" }}>
            <span className="eyebrow">Try it now</span>
            <h2>Your first line of Python</h2>
            <CodeEditor defaultCode='print("Hello World")' onMascotLine={handleMascotLine} />
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <span className="eyebrow">Why PyKids</span>
          <h2>Built for curious young minds</h2>
          <p>No jargon, no walls of text — just a mascot, a playground, and small wins that add up fast.</p>
        </div>
        <div className="why-strip">
          {WHY.map((item, i) => (
            <div
              key={item.title}
              className="why-card card card-hover fade-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap" style={{ textAlign: "center" }}>
        <Link to="/lessons" className="btn btn-accent">
          Start the first lesson 🚀
        </Link>
      </section>
    </>
  );
}
