import React, { useState, useEffect } from "react";

const EMPTY = {
  name:       "",
  studentId:  "",
  email:      "",
  course:     "Software Engineering",
  year:       1,
};

const COURSES = [
  "Computer Science",
  "Software Engineering",
  "IT",
  "Cybersecurity",
];

export default function StudentForm({ onSubmit, editingStudent, onCancel }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    setForm(editingStudent || EMPTY);
  }, [editingStudent]);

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
      <h2>{editingStudent ? "✏️ Edit Student" : "➕ Add Student"}</h2>

      <div className="form-row">
        <div className="form-group">
          <label>Full Name</label>
          <input name="name" placeholder="e.g. Kavindu Perera" value={form.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Student ID</label>
          <input name="studentId" placeholder="e.g. IT21234567" value={form.studentId} onChange={handleChange} required />
        </div>
      </div>

      <div className="form-group">
        <label>Email</label>
        <input name="email" type="email" placeholder="student@sliit.lk" value={form.email} onChange={handleChange} required />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Course</label>
          <select name="course" value={form.course} onChange={handleChange}>
            {COURSES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Year</label>
          <select name="year" value={form.year} onChange={handleChange}>
            {[1,2,3,4].map(y => <option key={y} value={y}>Year {y}</option>)}
          </select>
        </div>
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn-primary">
          {editingStudent ? "Update Student" : "Add Student"}
        </button>
        {editingStudent && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
