import { useState } from "react";
import UploadPanel from "./components/UploadPanel";
import ResultPanel from "./components/ResultPanel";
import ThesaurusPanel from "./components/ThesaurusPanel";
import TextPanel from "./components/TextPanel";

export default function App() {
  const [activeTab, setActiveTab] = useState("upload");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#f8f7f4", fontFamily: "system-ui, sans-serif" }}>
      <header style={{ background: "#fff", borderBottom: "1px solid #e5e3dc", padding: "0 2rem" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", display: "flex", alignItems: "center", gap: "2rem", height: 56 }}>
          <span style={{ fontWeight: 600, fontSize: 16, letterSpacing: "-0.02em" }}>DocCategorizer</span>
          <nav style={{ display: "flex", gap: "1.5rem" }}>
            {[["upload", "Upload File"], ["text", "Paste Text"], ["thesaurus", "Thesaurus"]].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                style={{
                  background: "none", border: "none", cursor: "pointer", fontSize: 14,
                  color: activeTab === id ? "#111" : "#888",
                  borderBottom: activeTab === id ? "2px solid #111" : "2px solid transparent",
                  padding: "4px 0", fontWeight: activeTab === id ? 500 : 400,
                }}
              >{label}</button>
            ))}
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: 960, margin: "0 auto", padding: "2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: result ? "1fr 1fr" : "1fr", gap: "1.5rem" }}>
          <div>
            {activeTab === "upload" && (
              <UploadPanel onResult={setResult} loading={loading} setLoading={setLoading} />
            )}
            {activeTab === "text" && (
              <TextPanel onResult={setResult} loading={loading} setLoading={setLoading} />
            )}
            {activeTab === "thesaurus" && <ThesaurusPanel />}
          </div>
          {result && <ResultPanel result={result} onClose={() => setResult(null)} />}
        </div>
      </main>
    </div>
  );
}
