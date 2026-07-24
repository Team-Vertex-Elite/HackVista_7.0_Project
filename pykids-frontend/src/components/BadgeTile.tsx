import type { Badge } from "../types";

export default function BadgeTile({ emoji, label, locked }: Badge) {
  return (
    <div className={`badge-tile card card-hover${locked ? " locked" : " unlocked"}`}>
      <div className="badge-emoji">{emoji}</div>
      <span>{label}</span>
    </div>
  );
}
