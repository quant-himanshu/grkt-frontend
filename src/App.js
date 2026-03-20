import { useState } from "react";

const API = "http://localhost:8000";

export default function App() {
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!resumeText || !jdText) {
      alert("Resume aur JD dono bharo!");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const form = new FormData();
      form.append("resume_text", resumeText);
      form.append("jd_text", jdText);
      const res = await fetch(`${API}/analyze-text`, {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      alert("Backend chal raha hai? python main.py check karo");
    }
    setLoading(false);
  };

  return (
    <div style={{ fontFamily: "Arial", maxWidth: 900, margin: "0 auto", padding: 24, background: "#0a1628", minHeight: "100vh", color: "#fff" }}>
      
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h1 style={{ fontSize: 48, color: "#00b894", margin: 0 }}>G-RKT</h1>
        <p style={{ color: "#8faab0", fontSize: 16 }}>Graph-Centric Reinforcement Knowledge Tracing</p>
      </div>

      {/* Input Section */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
        <div>
          <label style={{ color: "#00b894", fontWeight: "bold", display: "block", marginBottom: 8 }}>
            Resume Text
          </label>
          <textarea
            rows={10}
            placeholder="Resume yahan paste karo..."
            value={resumeText}
            onChange={e => setResumeText(e.target.value)}
            style={{ width: "100%", background: "#0d1f30", color: "#fff", border: "1px solid #1a3040", borderRadius: 8, padding: 12, fontSize: 13, resize: "vertical" }}
          />
        </div>
        <div>
          <label style={{ color: "#00b894", fontWeight: "bold", display: "block", marginBottom: 8 }}>
            Job Description
          </label>
          <textarea
            rows={10}
            placeholder="Job description yahan paste karo..."
            value={jdText}
            onChange={e => setJdText(e.target.value)}
            style={{ width: "100%", background: "#0d1f30", color: "#fff", border: "1px solid #1a3040", borderRadius: 8, padding: 12, fontSize: 13, resize: "vertical" }}
          />
        </div>
      </div>

      <button
        onClick={analyze}
        disabled={loading}
        style={{ width: "100%", padding: "14px", background: loading ? "#0d1f30" : "#00b894", color: loading ? "#8faab0" : "#000", border: "none", borderRadius: 8, fontSize: 16, fontWeight: "bold", cursor: loading ? "not-allowed" : "pointer" }}
      >
        {loading ? "G-RKT Algorithm Running..." : "Analyze & Generate Pathway"}
      </button>

      {/* Results */}
      {result && (
        <div style={{ marginTop: 32 }}>

          {/* Match Score */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
            {[
              { label: "Match Score", value: `${result.match_score}%`, color: result.match_score > 70 ? "#00b894" : result.match_score > 40 ? "#f6a623" : "#e84343" },
              { label: "Gaps Found", value: result.gaps?.length || 0, color: "#e84343" },
              { label: "Training Hours", value: result.total_hours, color: "#7b61ff" },
              { label: "Hours Saved", value: result.hours_saved, color: "#00b894" },
            ].map((s, i) => (
              <div key={i} style={{ background: "#0d1f30", borderRadius: 8, padding: 16, textAlign: "center", border: "1px solid #1a3040" }}>
                <div style={{ fontSize: 32, fontWeight: "bold", color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#8faab0", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Skill Gaps */}
          {result.gaps?.length > 0 && (
            <div style={{ background: "#0d1f30", borderRadius: 8, padding: 20, marginBottom: 20, border: "1px solid #1a3040" }}>
              <h3 style={{ color: "#e84343", marginBottom: 16 }}>Skill Gaps Identified</h3>
              {result.gaps.map((gap, i) => (
                <div key={i} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontWeight: "bold", textTransform: "capitalize" }}>{gap.skill}</span>
                    <span style={{ color: gap.priority === "HIGH" ? "#e84343" : "#f6a623", fontSize: 12 }}>{gap.priority}</span>
                  </div>
                  <div style={{ background: "#0a1628", borderRadius: 4, height: 8, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${gap.current * 100}%`, background: "#00b894", borderRadius: 4 }} />
                  </div>
                  <div style={{ fontSize: 11, color: "#8faab0", marginTop: 2 }}>
                    Current: {Math.round(gap.current * 100)}% → Required: 80%
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pathway */}
          {result.pathway?.length > 0 && (
            <div style={{ background: "#0d1f30", borderRadius: 8, padding: 20, border: "1px solid #1a3040" }}>
              <h3 style={{ color: "#00b894", marginBottom: 16 }}>
                Personalized Learning Pathway — {result.pathway.length} modules
              </h3>
              {result.pathway.map((module, i) => (
                <div key={i} style={{ background: "#0a1628", borderRadius: 8, padding: 16, marginBottom: 12, borderLeft: "3px solid #00b894" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div>
                      <span style={{ background: "#00b894", color: "#000", borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: "bold", marginRight: 8 }}>
                        Step {module.step}
                      </span>
                      <span style={{ fontWeight: "bold", fontSize: 15 }}>{module.title}</span>
                    </div>
                    <span style={{ color: "#8faab0", fontSize: 12 }}>{module.duration_hrs} hrs</span>
                  </div>

                  {/* Mastery Progress */}
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
                    <span style={{ fontSize: 11, color: "#8faab0" }}>Mastery:</span>
                    <span style={{ color: "#e84343", fontSize: 12 }}>{Math.round(module.mastery_before * 100)}%</span>
                    <span style={{ color: "#8faab0" }}>→</span>
                    <span style={{ color: "#00b894", fontSize: 12, fontWeight: "bold" }}>{Math.round(module.mastery_after * 100)}%</span>
                    <span style={{ color: "#00b894", fontSize: 11 }}>(+{Math.round(module.mastery_gain * 100)}%)</span>
                  </div>

                  {/* Reasoning Trace */}
                  <div style={{ background: "#0d1f30", borderRadius: 6, padding: 12 }}>
                    <div style={{ fontSize: 11, color: "#7b61ff", fontWeight: "bold", marginBottom: 6 }}>Reasoning Trace</div>
                    {[
                      ["Gap", module.reasoning.step1_gap],
                      ["Evidence", module.reasoning.step2_evidence],
                      ["Prereq", module.reasoning.step3_prereq],
                      ["Impact", module.reasoning.step4_impact],
                    ].map(([label, text], j) => (
                      <div key={j} style={{ display: "flex", gap: 8, marginBottom: 4, fontSize: 11 }}>
                        <span style={{ background: "#7b61ff", color: "#fff", borderRadius: 3, padding: "1px 6px", fontSize: 10, flexShrink: 0 }}>{label}</span>
                        <span style={{ color: "#c8deff" }}>{text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {result.gaps?.length === 0 && (
            <div style={{ textAlign: "center", padding: 40, background: "#0d1f30", borderRadius: 8, border: "1px solid #00b894" }}>
              <div style={{ fontSize: 40 }}>🎉</div>
              <h3 style={{ color: "#00b894" }}>Is role ke liye already ready ho!</h3>
              <p style={{ color: "#8faab0" }}>Match Score: {result.match_score}% — Koi training required nahi</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}