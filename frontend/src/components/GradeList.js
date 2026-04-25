import React from "react";

const gradeColor = (g) => {
  if (!g) return "gray";
  if (g.startsWith("A")) return "green";
  if (g.startsWith("B")) return "blue";
  if (g.startsWith("C")) return "amber";
  if (g === "D")         return "orange";
  return "red";
};

export default function GradeList({ grades, onEdit, onDelete }) {
  if (grades.length === 0) {
    return <div className="empty">No grades recorded yet.</div>;
  }

  return (
    <div className="grade-table-wrap">
      <table className="grade-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Subject</th>
            <th>Score</th>
            <th>Grade</th>
            <th>Semester</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {grades.map(g => (
            <tr key={g._id}>
              <td>
                <strong>{g.student?.name || "—"}</strong>
                <br />
                <span className="sub-text">{g.student?.studentId}</span>
              </td>
              <td>{g.subject}</td>
              <td className="score-cell">{g.score}</td>
              <td>
                <span className={`badge badge-${gradeColor(g.grade)}`}>
                  {g.grade}
                </span>
              </td>
              <td>{g.semester}</td>
              <td>{g.academicYear}</td>
              <td>
                <div className="row-actions">
                  <button className="btn-edit"   onClick={() => onEdit(g)}>Edit</button>
                  <button className="btn-delete" onClick={() => onDelete(g._id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
