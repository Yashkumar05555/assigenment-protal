import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { apiGetAssignments, apiAddAssignment } from "../services/mockApi";
import { useNavigate } from "react-router-dom";

export default function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();

  useEffect(() => {
    apiGetAssignments().then(setAssignments);
  }, []);

  const handleAdd = async () => {
    if (!title.trim()) return;
    const created = await apiAddAssignment({
      classId: "c1",
      title,
      description: "Auto-created",
      dueAt: Date.now() + 7*24*60*60*1000,
      createdBy: user.id
    });
    setAssignments(prev => [created, ...prev]);
    setTitle("");
  };

  return (
    <div>
      <Navbar />
      <div className="page-center">
        <div className="card wide">
          <h2>Assignments</h2>

          {user.role === "teacher" && (
            <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
              <input className="input" placeholder="New assignment title" value={title} onChange={(e) => setTitle(e.target.value)} />
              <button className="btn primary" onClick={handleAdd}>Add</button>
            </div>
          )}

          <ul style={{ listStyle: "none", padding: 0 }}>
            {assignments.map(a => (
              <li key={a.id} className="list-item" onClick={() => navigate("/submissions")}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{a.title}</div>
                    <div style={{ color: "#666", fontSize: 13 }}>{a.description}</div>
                  </div>
                  <div style={{ alignSelf: "center" }}>
                    <button className="btn small">View</button>
                  </div>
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
