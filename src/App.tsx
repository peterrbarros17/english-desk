import { useState } from "react";
import type { CorrectionResult } from "./domain/correction";
import { MockCorrectionProvider } from "./services/mockCorrectionProvider";
import "./App.css";

const provider = new MockCorrectionProvider();
type Status = "idle" | "loading" | "success" | "error";

function App() {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<CorrectionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleCorrect() {
    const text = input.trim();
    if (!text) {
      setError("Please enter some English text to correct.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setError(null);
    try {
      const correction = await provider.correct(text);
      setResult(correction);
      setStatus("success");
    } catch {
      setError("Could not correct the text. Please try again.");
      setStatus("error");
    }
  }

  function handleReset() {
    setInput("");
    setResult(null);
    setError(null);
    setStatus("idle");
  }

  async function handleCopy() {
    if (result) await navigator.clipboard.writeText(result.correctedText);
  }

  return (
    <main className="container">
      <p className="eyebrow">Local-first desktop assistant</p>
      <h1>EnglishDesk</h1>
      <p className="tagline">
        Your local desktop assistant to practice and improve your English.
      </p>

      <section className="card" aria-label="Correction form">
        <label htmlFor="english-input">Your English text</label>
        <textarea
          id="english-input"
          value={input}
          onChange={(e) => setInput(e.target.value)} // liga o input ao estado
          placeholder="Type or paste your English text here..."
          rows={5}
        />

        <div className="actions">
          <button
            type="button"
            onClick={handleCorrect}
            disabled={status === "loading"}
          >
            {status === "loading" ? "Correcting..." : "Correct"}
          </button>
          <button type="button" onClick={handleReset}>
            Clear
          </button>
        </div>

        {status === "loading" && <p>Correcting...</p>}
        {status === "error" && error && <p role="alert">{error}</p>}
      </section>

      {status === "success" && result && (
        <section className="card" aria-label="Correction result">
          <div>
            <h2>Original</h2>
            <p>{result.originalText}</p>
          </div>

          <div>
            <h2>Corrected</h2>
            <p>{result.correctedText}</p>
            <button type="button" onClick={handleCopy}>
              Copy corrected
            </button>
          </div>

          <div>
            <h2>Natural alternative</h2>
            <p>{result.naturalAlternative}</p>
          </div>

          <div>
            <h2>Explanations (PT-BR)</h2>
            <ul>
              {result.explanations.map((item) => (
                <li key={item.issue}>
                  <strong>{item.issue}:</strong> {item.rule}
                  {item.example ? <> Example: {item.example}</> : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}

export default App;
