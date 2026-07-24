import { useState } from "react";
import CodeEditor from "../components/CodeEditor";
import Mascot from "../components/Mascot";
import type { MascotMood } from "../components/Mascot";

const SNIPPETS = [
  { label: "Hello World", code: 'print("Hello World")' },
  { label: "PyKids", code: 'print("PyKids")' },
  { label: "I love coding!", code: 'print("I love coding!")' },
];

export default function Playground() {
  const [message, setMessage] = useState("Ready when you are — type some code and hit Run!");
  const [mood, setMood] = useState<MascotMood>("idle");

  function handleMascotLine(line: string, ok: boolean) {
    setMessage(line);
    setMood(ok ? "excited" : "confused");
  }

  return (
    <div className="wrap section">
      <div className="section-head">
        <span className="eyebrow">Playground</span>
        <h1>Free-code with Pixel</h1>
        <p>No lesson to follow — just you, the editor, and a fox who reacts to everything you write.</p>
      </div>

      <div className="playground-layout">
        <div className="playground-side">
          <Mascot message={message} mood={mood} />
        </div>
        <div>
          <CodeEditor
            filename="playground.py"
            defaultCode='print("Hello World")'
            snippets={SNIPPETS}
            onMascotLine={handleMascotLine}
          />
        </div>
      </div>
    </div>
  );
}
