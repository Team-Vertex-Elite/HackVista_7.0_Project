import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, ApiError } from "../api/client";
import { useAuth } from "../context/AuthContext";
import Confetti from "../components/Confetti";
import type { Difficulty, Lesson } from "../types";

const FILTERS: Array<"All" | Difficulty> = ["All", "Easy", "Medium", "Hard"];
const PILL_CLASS: Record<Difficulty, string> = {
  Easy: "pill-easy",
  Medium: "pill-medium",
  Hard: "pill-hard",
};

export default function Lessons() {
  const { isAuthenticated } = useAuth();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [filter, setFilter] = useState<"All" | Difficulty>("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    api
      .lessons()
      .then(setLessons)
      .catch((err) => setError(err instanceof ApiError ? err.message : "Couldn't load lessons."))
      .finally(() => setLoading(false));
  }, []);

  async function advance(lesson: Lesson) {
    if (!isAuthenticated) return;
    setBusyId(lesson.id);
    const nextPercent = Math.min(lesson.percent + 25, 100);
    try {
      const updated = await api.updateLessonProgress(lesson.id, nextPercent);
      setLessons((prev) => prev.map((l) => (l.id === lesson.id ? updated : l)));
      if (updated.completed && !lesson.completed) setCelebrate(true);
    } catch {
      /* silently ignore — the button just won't move */
    } finally {
      setBusyId(null);
    }
  }

  const visible = lessons.filter((l) => filter === "All" || l.difficulty === filter);

  return (
    <div className="wrap section">
      <Confetti active={celebrate} onDone={() => setCelebrate(false)} />

      <div className="section-head">
        <span className="eyebrow">Lessons</span>
        <h1>Six steps from "Hello" to real programs</h1>
        <p>Work through them in order, or jump to whichever one looks the most fun today.</p>
      </div>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-chip${filter === f ? " active" : ""}`}
            onClick={() => setFilter(f)}
            type="button"
          >
            {f}
          </button>
        ))}
      </div>

      {loading && (
        <div className="page-loading">
          <span className="spinner" /> Fetching lessons…
        </div>
      )}

      {error && <p className="form-error" style={{ maxWidth: 420, margin: "0 auto" }}>{error}</p>}

      {!loading && !error && (
        <div className="lessons-grid">
          {visible.map((lesson, i) => (
            <div
              key={lesson.id}
              className="lesson-card card card-hover fade-up"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="lesson-card-top">
                <span className="lesson-number">LESSON {String(lesson.number).padStart(2, "0")}</span>
                <span className={`pill ${PILL_CLASS[lesson.difficulty]}`}>{lesson.difficulty}</span>
              </div>
              <h3 style={{ margin: 0 }}>{lesson.title}</h3>
              <p style={{ marginBottom: 0 }}>{lesson.description}</p>

              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${lesson.percent}%` }} />
              </div>
              <div className="lesson-progress-row">
                <span>{lesson.percent}%</span>
                {lesson.completed && <span>✓ Completed</span>}
              </div>

              {isAuthenticated ? (
                <button
                  className={`btn ${lesson.completed ? "btn-mint" : "btn-primary"} btn-sm`}
                  onClick={() => advance(lesson)}
                  disabled={busyId === lesson.id}
                >
                  {busyId === lesson.id
                    ? "Saving…"
                    : lesson.completed
                    ? "Review lesson"
                    : lesson.percent > 0
                    ? "Continue"
                    : "Start lesson"}
                </button>
              ) : (
                <Link to="/login" className="btn btn-ghost btn-sm">
                  Login to start
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
