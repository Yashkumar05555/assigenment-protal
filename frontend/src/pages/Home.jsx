import React from "react";

export default function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Welcome to Classroom Portal</h1>
      <p style={styles.subText}>
        Manage your classes, assignments, and submissions efficiently.  
        Student, teacher, and admin dashboards are all included.
      </p>
      <div style={styles.features}>
        <div style={styles.featureCard}>
          <h3>📚 Assignments</h3>
          <p>Create, view, and manage class assignments easily.</p>
        </div>
        <div style={styles.featureCard}>
          <h3>🎓 Classes</h3>
          <p>Enroll students, assign teachers, and organize classes.</p>
        </div>
        <div style={styles.featureCard}>
          <h3>📝 Submissions</h3>
          <p>Students submit work, teachers grade, and give feedback.</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "3rem",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f8f9fa",
    textAlign: "center",
  },
  heading: {
    fontSize: "2.5rem",
    color: "#1e3c72",
    marginBottom: "1rem",
  },
  subText: {
    fontSize: "1.2rem",
    color: "#555",
    marginBottom: "3rem",
    lineHeight: "1.6",
  },
  features: {
    display: "flex",
    justifyContent: "center",
    gap: "2rem",
    flexWrap: "wrap",
  },
  featureCard: {
    backgroundColor: "#fff",
    padding: "2rem",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    minWidth: "220px",
    textAlign: "center",
  },
};
