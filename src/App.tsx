import "./App.css";

const features = [
  "Correct selected text with a clear explanation.",
  "Learn from your mistakes with practical feedback.",
  "Practice English during your daily software work.",
];

function App() {
  return (
    <main className="container">
      <p className="eyebrow">Local-first desktop assistant</p>
      <h1>EnglishDesk</h1>
      <p className="tagline">
        Your local desktop assistant to practice and improve your English.
      </p>

      <section className="card" aria-label="Planned features">
        <h2>Built for daily practice</h2>
        <ul>
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <p className="status">
        MVP foundation ready. Next: text correction workflow.
      </p>
    </main>
  );
}

export default App;
