import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { apiGetSubmissions, apiAddSubmission, apiGradeSubmission } from "../services/mockApi";
import { useNavigate } from "react-router-dom";

export default function Submissions() {
  const [subs, setSubs] = useState([]);
  const [link, setLink] = useState("");
  const [grading, setGrading] = useState({});
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();

  useEffect(() => {
    apiGetSubmissions().then(setSubs);
  }, []);

  const handleSubmit = async () => {
    if (!link.trim()) return;
    await apiAddSubmission({ assignmentId: "a1", studentId: user.id, link });
    const updated = await apiGetSubmissions();
    setSubs(updated);
    setLink("");
  };

  const handleGrade = async (submissionId) => {
    const g = grading[submissionId];
    if (!g) return alert("Enter grade");
    await apiGradeSubmission(submissionId, g);
    const updated = await apiGetSubmissions();
    setSubs(updated);
    setGrading(prev => ({ ...prev, [submissionId]: "" }));
  };

  return (
    <div>
      <Navbar />
      <div className="page-center">
        <div className="card wide">
          <h2>Submissions</h2>

          {user.role === "student" && (
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              <input className="input" placeholder="Submission link" value={link} onChange={(e) => setLink(e.target.value)} />
              <button className="btn primary" onClick={handleSubmit}>Submit</button>
            </div>
          )}

          <ul style={{ listStyle: "none", padding: 0 }}>
            {subs.length === 0 && <div>No submissions yet.</div>}
            {subs.map(s => (
              <li key={s.id} className="list-item">
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700 }}>{s.link}</div>
                    <div style={{ color: "#666", fontSize: 13 }}>By: {s.studentId} • {new Date(s.submittedAt).toLocaleString()}</div>
                    <div style={{ marginTop: 6 }}>Status: <strong>{s.status}</strong> {s.grade ? `• Grade: ${s.grade}` : ""}</div>
                  </div>

                  {user.role === "teacher" && s.status === "submitted" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 120 }}>
                      <input className="input small" placeholder="Grade" value={grading[s.id] || ""} onChange={(e) => setGrading(prev => ({ ...prev, [s.id]: e.target.value }))} />
                      <button className="btn primary" onClick={() => handleGrade(s.id)}>Save Grade</button>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 12 }}>
            <button className="btn secondary" onClick={() => navigate("/dashboard")}>Back</button>
          </div>
        </div>
      </div>
    </div>
  );
}
