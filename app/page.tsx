"use client";

import { useState } from "react";
import { Recommendation } from "@/lib/types";

export default function Home() {
  const [preferences, setPreferences] = useState("");
  const [budget, setBudget] = useState<number | "">("");
  const [results, setResults] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit() {
    setLoading(true);
    setSubmitted(false);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preferences, budget }),
      });
      const data = await res.json();
      setResults(data.recommendations ?? []);
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  }

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Recommendations</h1>
      <textarea
        value={preferences}
        onChange={(e) => setPreferences(e.target.value)}
        placeholder="Tell me what you're into..."
        rows={3}
        style={{ width: "100%", padding: 8 }}
      />
      <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 6 }}>
        <label htmlFor="budget" style={{ fontWeight: 500 }}>Budget ($)</label>
        <input
          id="budget"
          type="number"
          min={0}
          value={budget}
          onChange={(e) => setBudget(e.target.value === "" ? "" : Number(e.target.value))}
          placeholder="e.g. 50"
          style={{ padding: "6px 8px", width: 120 }}
        />
      </div>
      <button onClick={handleSubmit} disabled={loading || budget === ""} style={{ marginTop: 8, padding: "8px 16px" }}>
        {loading ? "Thinking..." : "Get recommendations"}
      </button>
      {submitted && !loading && (
        <>
          {results.length === 0 ? (
            <p style={{ marginTop: 24, color: "#888" }}>No recommendations found for your selected budget.</p>
          ) : (
            <>
              {results.length < 3 && (
                <p style={{ marginTop: 24, color: "#888" }}>
                  Only {results.length} recommendation{results.length === 1 ? "" : "s"} found within your budget.
                </p>
              )}
              <ul style={{ marginTop: results.length < 3 ? 8 : 24, listStyle: "none", padding: 0 }}>
                {results.map((r) => (
                  <li key={r.id} style={{ marginBottom: 16, padding: 12, border: "1px solid #ddd", borderRadius: 8 }}>
                    <strong>{r.title}</strong>
                    <span style={{ float: "right", color: "#444" }}>${r.price.toFixed(2)}</span>
                    <p style={{ margin: "4px 0 0", color: "#555" }}>{r.description}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </main>
  );
}