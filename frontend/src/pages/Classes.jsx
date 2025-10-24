import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { apiGetClasses, apiAddClass } from "../services/mockApi";
import { useNavigate } from "react-router-dom";

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [title, setTitle] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    apiGetClasses().then(setClasses);
  }, []);

  const handleAdd = async () => {
    if (!title.trim()) return;
    const created = await apiAddClass({ title, code: "C" + Math.floor(Math.random() * 900 + 100), description: "Created class", teacherId: user.id });
    setClasses(prev => [created, ...prev]);
    setTitle("");
  };

  return (
    <div>
      <Navbar />
      <div className="page-center">
        <div className="card wide">
          <h2>Classes</h2>

          {user.role === "teacher" && (
            <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
              <input className="input" placeholder="New class title" value={title} onChange={(e) => setTitle(e.target.value)} />
              <button className="btn primary" onClick={handleAdd}>Add</button>
            </div>
          )}

          <ul style={{ listStyle: "none", padding: 0 }}>
            {classes.map(c => (
              <li key={c.id} className="list-item" onClick={() => navigate("/assignments")}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{c.title}</div>
                    <div style={{ color: "#666", fontSize: 13 }}>{c.code} • Teacher: {c.teacherId}</div>
                  </div>
                  <div style={{ alignSelf: "center" }}>
                    <button className="btn small">Open</button>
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
