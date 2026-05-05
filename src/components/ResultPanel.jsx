export default function ResultPanel({ result, onClose }) {
  if (!result?.result) return null;

  const { result: r, filename, char_count, page_count, extracted_text_preview } = result;
  const conf = Math.round(r.confidence);
  const confColor = conf >= 75 ? "#16a34a" : conf >= 50 ? "#d97706" : "#dc2626";
  const methodLabel = {
    exact_thesaurus: "Thesaurus match",
    semantic_ai: "AI semantic",
    combined: "Combined",
    unmatched: "No match",
  }[r.method] || r.method;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Main result */}
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e5e3dc", padding: "1.5rem", position: "relative" }}>
        <button onClick={onClose} style={{
          position: "absolute", top: 12, right: 12, background: "none",
          border: "none", cursor: "pointer", color: "#aaa", fontSize: 18, lineHeight: 1,
        }}>×</button>

        <div style={{ fontSize: 11, color: "#888", fontWeight: 500, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 6 }}>
          Category result
        </div>
        <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", marginBottom: 12 }}>
          {r.category}
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 20, background: "#f0efe9", color: "#555" }}>
            {methodLabel}
          </span>
          {r.thesaurus_hits > 0 && (
            <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 20, background: "#f0efe9", color: "#555" }}>
              {r.thesaurus_hits} keyword hits
            </span>
          )}
          {r.flag_for_review && (
            <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 20, background: "#fff7ed", color: "#c2410c", border: "1px solid #fed7aa" }}>
              ⚠ Needs review
            </span>
          )}
        </div>

        {/* Confidence bar */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
            <span style={{ color: "#555" }}>Confidence</span>
            <span style={{ fontWeight: 600, color: confColor }}>{conf}%</span>
          </div>
          <div style={{ height: 6, background: "#f0efe9", borderRadius: 3 }}>
            <div style={{ height: "100%", width: `${conf}%`, background: confColor, borderRadius: 3, transition: "width 0.8s ease" }} />
          </div>
        </div>

        {/* Reasoning */}
        <div style={{ fontSize: 13, color: "#555", lineHeight: 1.6, borderLeft: "2px solid #e5e3dc", paddingLeft: 12 }}>
          {r.reasoning}
        </div>
      </div>

      {/* Alternatives */}
      {r.alternatives?.length > 0 && (
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e5e3dc", padding: "1.25rem" }}>
          <div style={{ fontSize: 11, color: "#888", fontWeight: 500, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 12 }}>
            Other candidates
          </div>
          {r.alternatives.map((alt) => (
            <div key={alt.category} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: "#555", flex: 1 }}>{alt.category}</span>
              <div style={{ flex: 2, height: 4, background: "#f0efe9", borderRadius: 2 }}>
                <div style={{ height: "100%", width: `${Math.round(alt.score)}%`, background: "#ccc", borderRadius: 2 }} />
              </div>
              <span style={{ fontSize: 12, color: "#aaa", minWidth: 36, textAlign: "right" }}>
                {Math.round(alt.score)}%
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Doc info */}
      {(filename || char_count) && (
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e5e3dc", padding: "1.25rem" }}>
          <div style={{ fontSize: 11, color: "#888", fontWeight: 500, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 10 }}>
            Document info
          </div>
          <table style={{ width: "100%", fontSize: 13, borderCollapse: "collapse" }}>
            <tbody>
              {filename && <tr><td style={{ color: "#888", paddingBottom: 4 }}>File</td><td style={{ textAlign: "right", fontWeight: 500 }}>{filename}</td></tr>}
              {char_count && <tr><td style={{ color: "#888", paddingBottom: 4 }}>Characters</td><td style={{ textAlign: "right" }}>{char_count.toLocaleString()}</td></tr>}
              {page_count && <tr><td style={{ color: "#888" }}>Pages</td><td style={{ textAlign: "right" }}>{page_count}</td></tr>}
            </tbody>
          </table>
          {extracted_text_preview && (
            <div style={{ marginTop: 10, padding: "8px 10px", background: "#f8f7f4", borderRadius: 6, fontSize: 12, color: "#666", fontFamily: "monospace", lineHeight: 1.5, maxHeight: 100, overflow: "auto" }}>
              {extracted_text_preview}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
