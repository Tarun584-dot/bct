import { useState } from "react";
import axios from "axios";

export default function VerifyForm() {
  const [hash,    setHash]    = useState("");
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  async function handleVerify() {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await axios.post("http://localhost:3001/api/verify", { hash });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Verification failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "2rem", maxWidth: 600, margin: "0 auto" }}>
      <h2>Verify a Document</h2>
      <p style={{ color: "#666" }}>Paste a SHA-256 hash to check if it was ever timestamped on the blockchain.</p>

      <textarea
        rows={3}
        placeholder="Paste 64-character SHA-256 hash here..."
        value={hash}
        onChange={(e) => setHash(e.target.value.trim())}
        style={{ width: "100%", padding: "0.75rem", borderRadius: 6, border: "1px solid #ccc", fontFamily: "monospace", fontSize: 13, resize: "vertical" }}
      />

      <button onClick={handleVerify} disabled={hash.length !== 64 || loading}
        style={{ marginTop: "0.75rem", padding: "0.75rem 2rem", background: "#7c3aed", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 15 }}>
        {loading ? "Checking..." : "Verify on Blockchain"}
      </button>

      {error && <p style={{ color: "red", marginTop: "1rem" }}>{error}</p>}

      {result && (
        <div style={{ marginTop: "1.5rem", borderRadius: 8, padding: "1rem",
          background: result.exists ? "#f0fdf4" : "#fef2f2",
          border: `1px solid ${result.exists ? "#bbf7d0" : "#fecaca"}` }}>
          {result.exists ? (
            <>
              <p style={{ color: "#16a34a", fontWeight: 600 }}>✅ Document verified on blockchain</p>
              <p><strong>Timestamped:</strong> {new Date(result.timestamp).toLocaleString()}</p>
              <p><strong>Owner address:</strong> <code style={{ fontSize: 12 }}>{result.owner}</code></p>
              {result.ipfsCid && <p><strong>IPFS CID:</strong> {result.ipfsCid}</p>}
            </>
          ) : (
            <p style={{ color: "#dc2626", fontWeight: 600 }}>❌ Document not found — never timestamped</p>
          )}
        </div>
      )}
    </div>
  );
}