import { useState } from "react";
import { categorizeText } from "../utils/api";

export default function TextPanel({ onResult, loading, setLoading }) {
  const [text, setText] = useState("");
  const [threshold, setThreshold] = useState(60);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await categorizeText(text, threshold);
      onResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e3dc", padding: "1rem" }}>
        <label style={{ fontSize: 12, color: "#888", fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          Document text
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your document text here..."
          style={{
            width: "100%", height: 220, marginTop: 8, fontSize: 13, fontFamily: "monospace",
            border: "none", outline: "none", resize: "vertical", lineHeight: 1.6,
            background: "transparent", color: "#111",
          }}
        />
        <div style={{ fontSize: 12, color: "#aaa", textAlign: "right" }}>{text.length} chars</div>
      </div>

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e3dc", padding: "1rem 1.25rem" }}>
        <label style={{ fontSize: 13, color: "#555", display: "flex", justifyContent: "space-between" }}>
          <span>Confidence threshold</span>
          <strong style={{ color: "#111" }}>{threshold}%</strong>
        </label>
        <input type="range" min={0} max={100} value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          style={{ width: "100%", marginTop: 8 }} />
      </div>

      {error && (
        <div style={{ background: "#fff5f5", border: "1px solid #fca5a5", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#dc2626" }}>
          {error}
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={!text.trim() || loading}
        style={{
          padding: "12px", borderRadius: 8, border: "1px solid #ccc",
          background: text.trim() && !loading ? "#111" : "#f0efe9",
          color: text.trim() && !loading ? "#fff" : "#888",
          cursor: text.trim() && !loading ? "pointer" : "not-allowed",
          fontWeight: 500, fontSize: 14,
        }}
      >
        {loading ? "Categorizing..." : "Categorize text →"}
      </button>
    </div>
  );
}
