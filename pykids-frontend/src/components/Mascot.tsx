import { useEffect, useState } from "react";

export type MascotMood = "idle" | "excited" | "thinking" | "confused";

const EMOJI_BY_MOOD: Record<MascotMood, string> = {
  idle: "🦊",
  excited: "🦊",
  thinking: "🦊",
  confused: "🦊",
};

interface MascotProps {
  message: string;
  mood?: MascotMood;
  size?: "sm" | "lg";
}

export default function Mascot({ message, mood = "idle", size = "lg" }: MascotProps) {
  const [pop, setPop] = useState(false);

  useEffect(() => {
    setPop(false);
    const raf = requestAnimationFrame(() => setPop(true));
    return () => cancelAnimationFrame(raf);
  }, [message]);

  return (
    <div className="mascot-stage">
      <div
        className={`mascot-avatar mood-${mood}`}
        style={size === "sm" ? { maxWidth: 140, fontSize: "3.2rem" } : undefined}
        role="img"
        aria-label="Pixel the fox, PyKids mascot"
      >
        {EMOJI_BY_MOOD[mood]}
      </div>
      <div className={`speech-bubble${pop ? " pop" : ""}`}>{message}</div>
    </div>
  );
}
