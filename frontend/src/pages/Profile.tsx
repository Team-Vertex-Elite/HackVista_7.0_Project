import { useEffect, useState } from "react";
import { api, ApiError } from "../api/client";
import BadgeTile from "../components/BadgeTile";
import type { Profile as ProfileData } from "../types";

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Profile() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .profile()
      .then(setProfile)
      .catch((err) => setError(err instanceof ApiError ? err.message : "Couldn't load your profile."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="page-loading">
        <span className="spinner" /> Loading your profile…
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="wrap section">
        <p className="form-error" style={{ maxWidth: 420, margin: "0 auto" }}>
          {error ?? "Something went wrong."}
        </p>
      </div>
    );
  }

  const pct = Math.min(Math.round((profile.xp / profile.xpToNext) * 100), 100);
  const maxWeekly = Math.max(...profile.weeklyXp, 1);

  return (
    <div className="wrap section">
      <div className="profile-header fade-up">
        <div className="profile-avatar">{profile.avatarEmoji}</div>
        <div style={{ flex: 1, minWidth: 220 }}>
          <h1 style={{ marginBottom: 4 }}>{profile.name}</h1>
          <p style={{ margin: 0, fontWeight: 700, color: "var(--primary)" }}>
            {profile.xp.toLocaleString()} XP
          </p>
          <div className="progress-track" style={{ marginTop: 10 }}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="profile-level-caption">
            <span>Level {profile.level}</span>
            <span>
              {profile.xp}/{profile.xpToNext} XP
            </span>
          </div>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-panel card fade-up">
          <h3>🏅 Badges</h3>
          <div className="badge-grid">
            {profile.badges.map((b) => (
              <BadgeTile key={b.label} {...b} />
            ))}
          </div>
        </div>

        <div className="profile-panel card fade-up" style={{ animationDelay: "0.08s" }}>
          <h3>✅ Completed lessons</h3>
          {profile.completedLessons.length === 0 ? (
            <p>No lessons completed yet — head to the Lessons page to earn your first XP!</p>
          ) : (
            <div className="completed-list">
              {profile.completedLessons.map((title) => (
                <div key={title} className="completed-item card">
                  <span>{title}</span>
                  <span className="check">✓</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="profile-panel card fade-up" style={{ animationDelay: "0.16s", gridColumn: "1 / -1" }}>
          <h3>📈 This week's XP</h3>
          <div className="xp-graph">
            {profile.weeklyXp.map((v, i) => (
              <div className="bar-col" key={i}>
                <div
                  className="bar"
                  style={{
                    height: `${Math.max((v / maxWeekly) * 100, 4)}%`,
                    animationDelay: `${i * 0.05}s`,
                  }}
                  title={`${v} XP`}
                />
                <span className="bar-label">{DAY_LABELS[i] ?? i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
