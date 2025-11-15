import { useState } from "react";

export default function App() {
  const [beforeImg, setBeforeImg] = useState(null);
  const [afterImg, setAfterImg] = useState(null);
  const [previewBefore, setPreviewBefore] = useState(null);
  const [previewAfter, setPreviewAfter] = useState(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // pick before image
  const onBeforeChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBeforeImg(file);
    setPreviewBefore(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  };

  // pick after (damaged) image
  const onAfterChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAfterImg(file);
    setPreviewAfter(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!afterImg) {
      alert("Upload the damaged image first.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const form = new FormData();
      form.append("image", afterImg);

      const res = await fetch("http://localhost:5000/api/detect-damage", {
        method: "POST",
        body: form,
      });

      const data = await res.json();
      console.log("AI RESULT:", data);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("AI failed to analyze image.");
    } finally {
      setLoading(false);
    }
  };

  const base64 = result?.outputs?.[0]?.visualization?.value || null;

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "2rem",
        background: "#020617",
        color: "white",
        fontFamily: "system-ui",
        marginTop:"30px"
      }}
    >
      <h1 style={{ fontSize: "2rem", marginTop: "1rem" }}>
        Vehicle Damage Assessment
      </h1>

      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        {/* BEFORE IMAGE */}
        <div>
          <h3>Good Car Image (Before)</h3>
          <input type="file" accept="image/*" onChange={onBeforeChange} />
          {previewBefore && (
            <img
              src={previewBefore}
              alt="before"
              style={{
                marginTop: "0.5rem",
                width: "280px",
                borderRadius: "10px",
                border: "1px solid #1f2937",
              }}
            />
          )}
        </div>

        {/* AFTER IMAGE */}
        <div>
          <h3>Damaged Car Image (After)</h3>
          <input type="file" accept="image/*" onChange={onAfterChange} />
          {previewAfter && (
            <img
              src={previewAfter}
              alt="after"
              style={{
                marginTop: "0.5rem",
                width: "280px",
                borderRadius: "10px",
                border: "1px solid #1f2937",
              }}
            />
          )}
        </div>
      </div>

      <button
        onClick={handleAnalyze}
        disabled={!afterImg || loading}
        style={{
          marginTop: "1rem",
          padding: "0.7rem 1.5rem",
          borderRadius: "999px",
          background: afterImg ? "#22c55e" : "#4b5563",
          color: "black",
          fontWeight: 600,
          cursor: afterImg ? "pointer" : "not-allowed",
          border: "none",
        }}
      >
        {loading ? "Analyzing..." : "Analyze Damage"}
      </button>

      {error && <p style={{ marginTop: "1rem", color: "#f87171" }}>{error}</p>}

      {/* RESULT SECTION */}
      {base64 && (
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            background: "#0b1220",
            borderRadius: "12px",
            border: "1px solid #1f2937",
            maxWidth: "650px",
          }}
        >
          <h2>Detected Damage</h2>
          <p style={{ opacity: 0.7 }}>
            Below is the AI-detected bounding box visualization.
          </p>

          <img
            src={`data:image/png;base64,${base64}`}
            alt="damage detected"
            style={{
              width: "100%",
              marginTop: "1rem",
              borderRadius: "10px",
            }}
          />
        </div>
      )}
    </div>
  );
}
