import React, { useState, useEffect } from "react";

const EMPTY = {
  student:      "",
  subject:      "",
  score:        "",
  semester:     "Semester 1",
  academicYear: "2024/2025",
};

const SEMESTERS    = ["Semester 1", "Semester 2"];
const ACAD_YEARS   = ["2022/2023", "2023/2024", "2024/2025", "2025/2026"];

export default function GradeForm({ onSubmit, editingGrade, students, onCancel }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    if (editingGrade) {
      setForm({
        student:      editingGrade.student?._id || editingGrade.student,
        subject:      editingGrade.subject,
        score:        editingGrade.score,
        semester:     editingGrade.semester,
        academicYear: editingGrade.academicYear,
      });
    } else {
      setForm(EMPTY);
    }
  }, [editingGrade]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(EMPTY);
  };

  return (
    <form onSubmit={handleSubmit} className="form-card">
      <h2>{editingGrade ? "✏️ Edit Grade" : "📝 Add Grade"}</h2>

      <div className="form-group">
        <label>Student</label>
        <select name="student" value={form.student} onChange={handleChange} required>
          <option value="">-- Select a student --</option>
          {students.map(s => (
            <option key={s._id} value={s._id}>
              {s.name} ({s.studentId})
            </option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Subject</label>
          <input name="subject" placeholder="e.g. Data Structures" value={form.subject} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Score (0–100)</label>
          <input name="score" type="number" min="0" max="100" placeholder="85" value={form.score} onChange={handleChange} required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Semester</label>
          <select name="semester" value={form.semester} onChange={handleChange}>
            {SEMESTERS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Academic Year</label>
          <select name="academicYear" value={form.academicYear} onChange={handleChange}>
            {ACAD_YEARS.map(y => <option key={y}>{y}</option>)}
          </select>
        </div>
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn-primary">
          {editingGrade ? "Update Grade" : "Add Grade"}
        </button>
        {editingGrade && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
