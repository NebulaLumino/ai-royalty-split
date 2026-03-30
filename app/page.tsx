"use client";

import { useState } from "react";

export default function Home() {
  const [contributors, setContributors] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contributors }),
      });
      const data = await res.json();
      setResult(data.result);
    } catch {
      setResult("Error generating content");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-center bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
          AI Royalty Split
        </h1>
        <p className="text-orange-300/70 text-center mb-8 text-sm">
          Generate fair royalty splits, publishing vs master breakdown & contract language
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-orange-300 mb-2 text-sm font-medium">
              Contributors & Roles (one per line)
            </label>
            <textarea
              value={contributors}
              onChange={(e) => setContributors(e.target.value)}
              placeholder="e.g.,\nJohn Smith - Producer, 50%\nJane Doe - Vocalist, 30%\nMike Jones - Songwriter, 20%"
              rows={6}
              className="w-full bg-gray-800/50 border border-orange-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/40 transition-all resize-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-500 hover:to-orange-600 disabled:from-orange-800 disabled:to-orange-900 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg shadow-orange-500/20 disabled:shadow-none"
          >
            {loading ? "Generating..." : "Generate Royalty Split"}
          </button>
        </form>

        {result && (
          <div className="mt-8 bg-gray-800/30 border border-orange-500/20 rounded-xl p-6">
            <h2 className="text-orange-300 font-semibold mb-4">Royalty Split Analysis</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed">
              {result}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
