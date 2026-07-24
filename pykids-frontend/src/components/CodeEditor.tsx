import { useMemo, useState } from "react";
import { api, ApiError } from "../api/client";
import type { ConsoleLine } from "../types";

interface Snippet {
  label: string;
  code: string;
}

interface CodeEditorProps {
  filename?: string;
  defaultCode: string;
  snippets?: Snippet[];
  onMascotLine?: (line: string, ok: boolean) => void;
  initialOutput?: ConsoleLine[];
}

export default function CodeEditor({
  filename = "hello_world.py",
  defaultCode,
  snippets,
  onMascotLine,
  initialOutput,
}: CodeEditorProps) {
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState<ConsoleLine[]>(
    initialOutput ?? [{ text: "// Ready when you are.", type: "ok" }]
  );
  const [running, setRunning] = useState(false);

  const lineCount = useMemo(() => Math.max(code.split("\n").length, 1), [code]);

  async function run() {
    setRunning(true);
    try {
      const result = await api.run(code);
      setOutput(result.output);
      onMascotLine?.(result.mascotLine, true);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Pixel tripped over a cable!";
      setOutput([{ text: message, type: "err" }]);
      onMascotLine?.("Uh oh, something went wrong on my end. 🔌", false);
    } finally {
      setRunning(false);
    }
  }

  function clear() {
    setCode("");
    setOutput([{ text: "Console cleared.", type: "ok" }]);
    onMascotLine?.("Clean slate! What should we try next?", true);
  }

  function reset() {
    setCode(defaultCode);
    setOutput([{ text: "// Ready when you are.", type: "ok" }]);
    onMascotLine?.("Back to the start! 🔁", true);
  }

  return (
    <div>
      <div className="editor-window">
        <div className="editor-titlebar">
          <div className="editor-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="editor-filename">{filename}</span>
          <div className="editor-actions">
            <button className="btn btn-ghost btn-sm" onClick={reset} type="button">
              Reset
            </button>
            <button className="btn btn-ghost btn-sm" onClick={clear} type="button">
              Clear
            </button>
            <button className="btn btn-primary btn-sm" onClick={run} disabled={running} type="button">
              {running ? "Running…" : "▶ Run"}
            </button>
          </div>
        </div>
        <div className="editor-body">
          <div className="editor-lines" aria-hidden="true">
            {Array.from({ length: lineCount }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <textarea
            className="code-input"
            spellCheck={false}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder='print("Hello World")'
            aria-label="Python code editor"
          />
        </div>
      </div>

      {snippets && snippets.length > 0 && (
        <div className="snippet-row">
          {snippets.map((s) => (
            <button
              key={s.label}
              type="button"
              className="snippet-chip"
              onClick={() => setCode(s.code)}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      <div className="console">
        <div className="console-label">Output console</div>
        {running ? (
          <div className="console-running" aria-live="polite">
            <span />
            <span />
            <span />
          </div>
        ) : (
          output.map((line, i) => (
            <div key={i} className={`console-line ${line.type}`}>
              {line.text}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
