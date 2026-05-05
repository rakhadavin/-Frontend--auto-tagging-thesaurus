import { useState, useRef } from "react";
import { categorizeFile } from "../utils/api";

export default function UploadPanel({ onResult, loading, setLoading }) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [threshold, setThreshold] = useState(60);
  const [error, setError] = useState(null);
  const inputRef = useRef();

  const handleFile = (f) => {
    setFile(f);
    setError(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleSubmit = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const data = await categorizeFile(file, threshold);
      onResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
        style={{
          border: `2px dashed ${dragging ? "#111" : "#ccc"}`,
          borderRadius: 12, padding: "3rem 2rem", textAlign: "center",
          cursor: "pointer", background: dragging ? "#f0efe9" : "#fff",
          transition: "all 0.15s",
        }}
      >
        <input ref={inputRef} type="file" accept=".pdf,.docx,.doc,.txt,.md,.csv"
          style={{ display: "none" }} onChange={(e) => handleFile(e.target.files[0])} />
        <div style={{ fontSize: 32, marginBottom: 8 }}>📄</div>
        {file ? (
          <div>
            <div style={{ fontWeight: 500 }}>{file.name}</div>
            <div style={{ fontSize: 13, color: "#888", marginTop: 4 }}>
              {(file.size / 1024).toFixed(1)} KB · Click to change
            </div>
          </div>
        ) : (
          <div>
            <div style={{ fontWeight: 500, marginBottom: 4 }}>Drop a file or click to browse</div>
            <div style={{ fontSize: 13, color: "#888" }}>PDF, DOCX, TXT — max 20MB</div>
          </div>
        )}
      </div>

      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e3dc", padding: "1rem 1.25rem" }}>
        <label style={{ fontSize: 13, color: "#555", display: "flex", justifyContent: "space-between" }}>
          <span>Confidence threshold</span>
          <strong style={{ color: "#111" }}>{threshold}%</strong>
        </label>
        <input type="range" min={0} max={100} value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          style={{ width: "100%", marginTop: 8 }} />
        <p style={{ fontSize: 12, color: "#888", marginTop: 6, lineHeight: 1.5 }}>
          Results below {threshold}% confidence will be flagged for human review.
        </p>
      </div>

      {error && (
        <div style={{ background: "#fff5f5", border: "1px solid #fca5a5", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#dc2626" }}>
          {error}
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={!file || loading}
        style={{
          padding: "12px", borderRadius: 8, border: "1px solid #ccc",
          background: file && !loading ? "#111" : "#f0efe9",
          color: file && !loading ? "#fff" : "#888",
          cursor: file && !loading ? "pointer" : "not-allowed",
          fontWeight: 500, fontSize: 14, transition: "all 0.15s",
        }}
      >
        {loading ? "Categorizing..." : "Categorize document →"}
      </button>
    </div>
  );
}
