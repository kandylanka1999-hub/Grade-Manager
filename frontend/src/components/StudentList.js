import React from "react";

const courseColor = {
  "Computer Science":    "blue",
  "Software Engineering":"purple",
  "IT":                  "teal",
  "Cybersecurity":       "red",
};

export default function StudentList({ students, onEdit, onDelete, onViewGrades }) {
  if (students.length === 0) {
    return <div className="empty">No students yet. Add one above!</div>;
  }

  return (
    <div className="card-grid">
      {students.map(s => (
        <div key={s._id} className="student-card">
          <div className="student-header">
            <div>
              <h3>{s.name}</h3>
              <p className="student-id">{s.studentId}</p>
            </div>
            <span className={`badge badge-${courseColor[s.course] || "gray"}`}>
              Year {s.year}
            </span>
          </div>

          <p className="student-email">📧 {s.email}</p>
          <p className="student-course">🎓 {s.course}</p>

          <div className="card-actions">
            <button className="btn-view"   onClick={() => onViewGrades(s)}>Grades</button>
            <button className="btn-edit"   onClick={() => onEdit(s)}>Edit</button>
            <button className="btn-delete" onClick={() => onDelete(s._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
