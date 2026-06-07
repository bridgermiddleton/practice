"use client";

import { useState } from "react";
import { Recommendation } from "@/lib/types";

export default function Home() {
  const [preferences, setPreferences] = useState("");
  const [results, setResults] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setLoading(true);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preferences }),
      });
      const data = await res.json();
      setResults(data.recommendations ?? []);
    } finally {
      setLoading(false);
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
      <button onClick={handleSubmit} disabled={loading} style={{ marginTop: 8, padding: "8px 16px" }}>
        {loading ? "Thinking..." : "Get recommendations"}
      </button>
      <ul style={{ marginTop: 24, listStyle: "none", padding: 0 }}>
        {results.map((r) => (
          <li key={r.id} style={{ marginBottom: 16, padding: 12, border: "1px solid #ddd", borderRadius: 8 }}>
            <strong>{r.title}</strong>
            <p style={{ margin: "4px 0 0", color: "#555" }}>{r.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}