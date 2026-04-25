import React, { useEffect, useState } from "react";
import { getGradesForStudent } from "../api";

const gradeColor = (g) => {
  if (!g) return "gray";
  if (g.startsWith("A")) return "green";
  if (g.startsWith("B")) return "blue";
  if (g.startsWith("C")) return "amber";
  return "red";
};

export default function StudentGradesModal({ student, onClose }) {
  const [grades, setGrades]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGradesForStudent(student._id)
      .then(res => { setGrades(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [student._id]);

  const avg = grades.length
    ? (grades.reduce((s, g) => s + g.score, 0) / grades.length).toFixed(1)
    : null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{student.name}</h2>
            <p>{student.studentId} · {student.course} · Year {student.year}</p>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {avg && (
          <div className="modal-stats">
            <div className="stat">
              <span className="stat-value">{avg}</span>
              <span className="stat-label">Average Score</span>
            </div>
            <div className="stat">
              <span className="stat-value">{grades.length}</span>
              <span className="stat-label">Subjects</span>
            </div>
          </div>
        )}

        {loading ? (
          <p className="loading">Loading grades...</p>
        ) : grades.length === 0 ? (
          <p className="empty">No grades recorded for this student.</p>
        ) : (
          <table className="grade-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Score</th>
                <th>Grade</th>
                <th>Semester</th>
                <th>Year</th>
              </tr>
            </thead>
            <tbody>
              {grades.map(g => (
                <tr key={g._id}>
                  <td>{g.subject}</td>
                  <td className="score-cell">{g.score}</td>
                  <td><span className={`badge badge-${gradeColor(g.grade)}`}>{g.grade}</span></td>
                  <td>{g.semester}</td>
                  <td>{g.academicYear}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
