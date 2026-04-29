import { useState } from "react";
import UploadForm from "./components/UploadForm";
import VerifyForm from "./components/VerifyForm";

export default function App() {
  const [tab, setTab] = useState("upload");

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", minHeight: "100vh", background: "#f8fafc" }}>
      <header style={{ background: "#1e293b", color: "#fff", padding: "1rem 2rem" }}>
        <h1 style={{ margin: 0, fontSize: 20 }}>Document Timestamp — Blockchain Proof</h1>
      </header>

      <nav style={{ display: "flex", gap: "1rem", padding: "1rem 2rem", borderBottom: "1px solid #e2e8f0", background: "#fff" }}>
        {["upload", "verify"].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: "0.5rem 1.25rem", borderRadius: 6, border: "none", cursor: "pointer",
              background: tab === t ? "#2563eb" : "transparent",
              color: tab === t ? "#fff" : "#64748b", fontWeight: tab === t ? 600 : 400 }}>
            {t === "upload" ? "Timestamp Document" : "Verify Document"}
          </button>
        ))}
      </nav>

      {tab === "upload" ? <UploadForm /> : <VerifyForm />}
    </div>
  );
}