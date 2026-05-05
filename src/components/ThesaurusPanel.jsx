import { useState, useEffect } from "react";
import { getCategories, addCategory } from "../utils/api";

export default function ThesaurusPanel() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCanonical, setNewCanonical] = useState("");
  const [newSynonyms, setNewSynonyms] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getCategories();
      setEntries(data);
    } catch (e) {
      setMsg({ type: "error", text: "Failed to load categories" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!newCanonical.trim()) return;
    setSaving(true);
    try {
      await addCategory({
        canonical: newCanonical.trim(),
        synonyms: newSynonyms.split(",").map(s => s.trim()).filter(Boolean),
      });
      setNewCanonical("");
      setNewSynonyms("");
      setMsg({ type: "ok", text: "Category saved!" });
      await load();
    } catch (e) {
      setMsg({ type: "error", text: e.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e5e3dc", padding: "1.25rem" }}>
        <div style={{ fontSize: 11, color: "#888", fontWeight: 500, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 12 }}>
          Add category
        </div>
        <input
          placeholder="Canonical name (e.g. Land Freight)"
          value={newCanonical}
          onChange={e => setNewCanonical(e.target.value)}
          style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #e5e3dc", fontSize: 13, marginBottom: 8, boxSizing: "border-box" }}
        />
        <input
          placeholder="Synonyms (comma-separated)"
          value={newSynonyms}
          onChange={e => setNewSynonyms(e.target.value)}
          style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #e5e3dc", fontSize: 13, marginBottom: 10, boxSizing: "border-box" }}
        />
        {msg && (
          <div style={{ fontSize: 12, color: msg.type === "ok" ? "#16a34a" : "#dc2626", marginBottom: 8 }}>
            {msg.text}
          </div>
        )}
        <button
          onClick={handleAdd}
          disabled={!newCanonical.trim() || saving}
          style={{
            padding: "8px 18px", borderRadius: 6, border: "1px solid #ccc",
            background: newCanonical.trim() ? "#111" : "#f0efe9",
            color: newCanonical.trim() ? "#fff" : "#aaa",
            cursor: newCanonical.trim() ? "pointer" : "not-allowed",
            fontSize: 13, fontWeight: 500,
          }}
        >{saving ? "Saving..." : "Add entry"}</button>
      </div>

      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e5e3dc", padding: "1.25rem" }}>
        <div style={{ fontSize: 11, color: "#888", fontWeight: 500, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 12 }}>
          {loading ? "Loading..." : `${entries.length} categories`}
        </div>
        {entries.map(entry => (
          <div key={entry.canonical} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #f0efe9" }}>
            <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 3 }}>{entry.canonical}</div>
            <div style={{ fontSize: 12, color: "#888", lineHeight: 1.6 }}>
              {entry.synonyms.join(" · ")}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
