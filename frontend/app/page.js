"use client";

import { useEffect, useState } from "react";

const LEARNINGS = [
  "Building a REST API with Node.js and Express",
  "Calling an LLM (OpenAI Responses API) from a backend",
  "Keeping API keys safe with environment variables (.env)",
  "Creating a frontend with Next.js and React",
  "Managing UI state with the useState hook",
  "Sending data from frontend to backend with fetch (POST + JSON)",
  "Connecting frontend and backend with a Next.js proxy (rewrites)",
  "Handling loading and error states for a better user experience",
];

function SparklesIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M12 2.5l1.6 4.6a3 3 0 0 0 1.8 1.8L20 10.5l-4.6 1.6a3 3 0 0 0-1.8 1.8L12 18.5l-1.6-4.6a3 3 0 0 0-1.8-1.8L4 10.5l4.6-1.6a3 3 0 0 0 1.8-1.8L12 2.5z" />
      <path d="M5 16l.6 1.6a1 1 0 0 0 .8.8L8 19l-1.6.6a1 1 0 0 0-.8.8L5 22l-.6-1.6a1 1 0 0 0-.8-.8L2 19l1.6-.6a1 1 0 0 0 .8-.8L5 16z" />
      <path d="M19 16l.6 1.6a1 1 0 0 0 .8.8L22 19l-1.6.6a1 1 0 0 0-.8.8L19 22l-.6-1.6a1 1 0 0 0-.8-.8L16 19l1.6-.6a1 1 0 0 0 .8-.8L19 16z" />
    </svg>
  );
}

export default function Home() {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showLearn, setShowLearn] = useState(false);

  // Close the "What will you learn?" dialog with the Escape key
  useEffect(() => {
    if (!showLearn) return;
    const onKey = (e) => e.key === "Escape" && setShowLearn(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showLearn]);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please enter a name.");
      setGreeting("");
      return;
    }

    setLoading(true);
    setError("");
    setGreeting("");

    try {
      // 1. Send data to the backend (proxied to http://localhost:3000/generator)
      const res = await fetch("/api/generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });

      if (!res.ok) throw new Error(`Server responded with ${res.status}`);

      // 2. The backend sends the greeting back as plain text
      const text = await res.text();
      setGreeting(text);
    } catch (err) {
      console.error(err);
      setError("Could not generate a greeting. Is the backend running on port 3000?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="card">
        <div className="logo">
          <SparklesIcon />
        </div>

        <h1 className="title">AI Greeting Generator</h1>
        <p className="subtitle">
          Enter a name and let AI craft a warm, personalized greeting just for them.
        </p>

        <button type="button" className="learn-btn" onClick={() => setShowLearn(true)}>
          What will you learn?
        </button>

        <form className="form" onSubmit={handleSubmit}>
          <input
            className="input"
            type="text"
            placeholder="Enter a name"
            aria-label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="generate-btn" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner" aria-hidden="true" /> Generating...
              </>
            ) : (
              "Generate Greeting"
            )}
          </button>
        </form>

        {error && (
          <div className="result error" role="alert">
            {error}
          </div>
        )}

        {greeting && (
          <div className="result" aria-live="polite">
            {greeting}
          </div>
        )}
      </section>

      {showLearn && (
        <div className="overlay" onClick={() => setShowLearn(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="learn-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="learn-title">What will you learn?</h2>
            <ul>
              {LEARNINGS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button type="button" className="generate-btn" onClick={() => setShowLearn(false)} autoFocus>
              Got it
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
