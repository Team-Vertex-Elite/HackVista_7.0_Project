import Mascot from "../components/Mascot";

const WHY_PYTHON = [
  {
    num: "01",
    title: "Reads like English",
    body: 'print("Hello") really does mean "say hello" — kids grasp intent before syntax.',
  },
  {
    num: "02",
    title: "Instant feedback",
    body: "One line of code produces one visible result, which keeps young learners engaged.",
  },
  {
    num: "03",
    title: "Grows with them",
    body: "The same language that teaches loops today powers games, apps, and AI tomorrow.",
  },
];

const STEPS = [
  { step: 1, title: "Watch Pixel", body: "See a live example before touching any code." },
  { step: 2, title: "Type together", body: "Follow along with guided starter snippets." },
  { step: 3, title: "Run & react", body: "Press Run and get an instant, friendly response." },
  { step: 4, title: "Level up", body: "Earn XP and badges that unlock the next lesson." },
];

export default function About() {
  return (
    <div className="wrap">
      <section className="section-head section" style={{ paddingBottom: 0 }}>
        <span className="eyebrow">About PyKids</span>
        <h1>Coding's first steps, made friendly</h1>
        <p>
          PyKids was built so that a seven-year-old's first experience with code is warm, visual,
          and a little bit silly — not a wall of syntax errors.
        </p>
      </section>

      <section className="section">
        <div className="mission-grid">
          <div className="mission-card card fade-up">
            <h3>🎯 Our mission</h3>
            <p>
              Give every child, regardless of background, a joyful and judgement-free first
              encounter with programming.
            </p>
          </div>
          <div className="mission-card card fade-up" style={{ animationDelay: "0.08s" }}>
            <h3>🔭 Our vision</h3>
            <p>
              A generation of kids who see code as a creative tool — as natural to pick up as
              crayons or building blocks.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <span className="eyebrow">Why Python?</span>
          <h2>The friendliest first language</h2>
        </div>
        <div className="why-python-grid">
          {WHY_PYTHON.map((item, i) => (
            <div
              key={item.num}
              className="numbered-card card card-hover fade-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="num">{item.num}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="mascot-about">
          <Mascot message="Whatever you print, I'll say it right back!" mood="excited" />
          <div>
            <span className="eyebrow">Meet the mascot</span>
            <h2>Say hello to Pixel</h2>
            <p>
              Pixel is a fox who "speaks" through the speech bubble on every page. Whatever a
              child prints, Pixel says back — turning code into conversation and making abstract
              syntax feel alive.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <span className="eyebrow">How it helps</span>
          <h2>From curious to confident</h2>
        </div>
        <div className="steps-grid">
          {STEPS.map((s, i) => (
            <div
              key={s.step}
              className="step-card card card-hover fade-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="step-badge">{s.step}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
