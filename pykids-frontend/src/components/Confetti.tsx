import { useEffect, useState } from "react";

const COLORS = ["#ff6b6b", "#ffc93c", "#2bd9a6", "#6c4cf1", "#37b6ff"];

interface Piece {
  id: number;
  left: number;
  color: string;
  delay: number;
  rotate: number;
}

interface ConfettiProps {
  active: boolean;
  onDone?: () => void;
}

export default function Confetti({ active, onDone }: ConfettiProps) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (!active) return;
    const next = Array.from({ length: 36 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: COLORS[i % COLORS.length],
      delay: Math.random() * 0.4,
      rotate: Math.random() * 360,
    }));
    setPieces(next);
    const timer = setTimeout(() => {
      setPieces([]);
      onDone?.();
    }, 1800);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  if (pieces.length === 0) return null;

  return (
    <div className="confetti-field" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            background: p.color,
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
}
