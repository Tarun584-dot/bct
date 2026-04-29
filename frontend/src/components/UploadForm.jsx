import { useState } from "react";
import axios from "axios";

export default function UploadForm() {
  const [file,    setFile]    = useState(null);
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  async function handleUpload() {
    if (!file) return;
    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("document", file);

    try {
      const res = await axios.post("http://localhost:3001/api/upload", formData);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "2rem", maxWidth: 600, margin: "0 auto" }}>
      <h2>Timestamp a Document</h2>
      <p style={{ color: "#666" }}>Upload any file to generate its SHA-256 fingerprint and record it on the blockchain.</p>

      <div style={{ border: "2px dashed #ccc", borderRadius: 8, padding: "2rem", textAlign: "center", marginBottom: "1rem" }}>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        {file && <p style={{ marginTop: 8, color: "#555" }}>Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)</p>}
      </div>

      <button onClick={handleUpload} disabled={!file || loading}
        style={{ padding: "0.75rem 2rem", background: "#2563eb", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 15 }}>
        {loading ? "Processing..." : "Generate Hash & Timestamp"}
      </button>

      {error && <p style={{ color: "red", marginTop: "1rem" }}>{error}</p>}
{result && (
  <div style={{ marginTop: "1.5rem", background: "var(--color-background-success, #f0fdf4)", border: "1px solid #bbf7d0", borderRadius: 8, padding: "1rem" }}>
    <p><strong>File:</strong> {result.filename}</p>
    <p style={{ wordBreak: "break-all" }}>
      <strong>SHA-256 Hash:</strong><br />
      <code style={{ fontSize: 12 }}>{result.hash}</code>
    </p>
    {result.ipfsCid && (
      <p>
        <strong>IPFS CID:</strong>{" "}
        <a href={result.ipfsUrl} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "#2563eb" }}>
          {result.ipfsCid}
        </a>
      </p>
    )}
    {result.transactionHash && (
      <p style={{ wordBreak: "break-all" }}>
        <strong>Transaction:</strong><br />
        <code style={{ fontSize: 12 }}>{result.transactionHash}</code>
      </p>
    )}
    <p style={{ color: "#16a34a", fontWeight: 600, marginTop: 8 }}>
      Document timestamped on blockchain successfully
    </p>
  </div>
)}
      
    </div>
  );
}