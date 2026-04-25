import React, { useState, useEffect } from "react";
import StudentForm        from "./components/StudentForm";
import StudentList        from "./components/StudentList";
import GradeForm          from "./components/GradeForm";
import GradeList          from "./components/GradeList";
import StudentGradesModal from "./components/StudentGradesModal";
import {
  getStudents, createStudent, updateStudent, deleteStudent,
  getGrades,   createGrade,   updateGrade,   deleteGrade,
} from "./api";
import "./App.css";

export default function App() {
  const [tab, setTab]                    = useState("students");
  const [students, setStudents]          = useState([]);
  const [grades, setGrades]              = useState([]);
  const [editingStudent, setEditStudent] = useState(null);
  const [editingGrade, setEditGrade]     = useState(null);
  const [modalStudent, setModalStudent]  = useState(null);
  const [error, setError]                = useState("");
  const [search, setSearch]              = useState("");

  useEffect(() => { fetchStudents(); fetchGrades(); }, []);

  const fetchStudents = async () => {
    try { const res = await getStudents(); setStudents(res.data); setError(""); }
    catch { setError("Could not load students. Is the backend running?"); }
  };

  const fetchGrades = async () => {
    try { const res = await getGrades(); setGrades(res.data); }
    catch { setError("Could not load grades."); }
  };

  const handleStudentSubmit = async (data) => {
    try {
      if (editingStudent) { await updateStudent(editingStudent._id, data); setEditStudent(null); }
      else { await createStudent(data); }
      fetchStudents();
    } catch (err) { setError(err.response?.data?.error || "Failed to save student."); }
  };

  const handleStudentDelete = async (id) => {
    if (!window.confirm("Delete this student and ALL their grades?")) return;
    try { await deleteStudent(id); fetchStudents(); fetchGrades(); }
    catch { setError("Failed to delete student."); }
  };

  const handleGradeSubmit = async (data) => {
    try {
      if (editingGrade) { await updateGrade(editingGrade._id, data); setEditGrade(null); }
      else { await createGrade(data); }
      fetchGrades();
    } catch (err) { setError(err.response?.data?.error || "Failed to save grade."); }
  };

  const handleGradeDelete = async (id) => {
    if (!window.confirm("Delete this grade?")) return;
    try { await deleteGrade(id); fetchGrades(); }
    catch { setError("Failed to delete grade."); }
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.studentId.toLowerCase().includes(search.toLowerCase()) ||
    s.course.toLowerCase().includes(search.toLowerCase())
  );

  const filteredGrades = grades.filter(g =>
    (g.student?.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (g.subject || "").toLowerCase().includes(search.toLowerCase()) ||
    (g.grade || "").toLowerCase().includes(search.toLowerCase())
  );

  const avgScore = grades.length
    ? (grades.reduce((s, g) => s + g.score, 0) / grades.length).toFixed(1)
    : "—";

  const gradeCount = (l) => grades.filter(g => g.grade && g.grade.startsWith(l)).length;

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>🎓 Grade Manager</h1>
          <p>SLIIT Student Grade Tracking System</p>
        </div>
        <input
          className="header-search"
          placeholder="🔍 Search students, subjects..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </header>

      <div className="stats-bar">
        <div className="stat-box"><span className="stat-num">{students.length}</span><span className="stat-lbl">Students</span></div>
        <div className="stat-box"><span className="stat-num">{grades.length}</span><span className="stat-lbl">Grades</span></div>
        <div className="stat-box"><span className="stat-num">{avgScore}</span><span className="stat-lbl">Avg Score</span></div>
        <div className="stat-box green"><span className="stat-num">{gradeCount("A")}</span><span className="stat-lbl">A Grades</span></div>
        <div className="stat-box red"><span className="stat-num">{gradeCount("F")}</span><span className="stat-lbl">Failures</span></div>
      </div>

      {error && <div className="error-banner">⚠️ {error}</div>}

      <div className="tabs">
        <button className={`tab ${tab === "students" ? "active" : ""}`} onClick={() => { setTab("students"); setSearch(""); }}>
          👤 Students ({students.length})
        </button>
        <button className={`tab ${tab === "grades" ? "active" : ""}`} onClick={() => { setTab("grades"); setSearch(""); }}>
          📊 All Grades ({grades.length})
        </button>
      </div>

      <main className="app-main">
        {tab === "students" && (
          <>
            <StudentForm onSubmit={handleStudentSubmit} editingStudent={editingStudent} onCancel={() => setEditStudent(null)} />
            <h2 className="section-title">{search ? `Results for "${search}"` : "All Students"}</h2>
            <StudentList students={filteredStudents} onEdit={setEditStudent} onDelete={handleStudentDelete} onViewGrades={setModalStudent} />
          </>
        )}
        {tab === "grades" && (
          <>
            <GradeForm onSubmit={handleGradeSubmit} editingGrade={editingGrade} students={students} onCancel={() => setEditGrade(null)} />
            <h2 className="section-title">{search ? `Results for "${search}"` : "All Grades"}</h2>
            <GradeList grades={filteredGrades} onEdit={setEditGrade} onDelete={handleGradeDelete} />
          </>
        )}
      </main>

      {modalStudent && <StudentGradesModal student={modalStudent} onClose={() => setModalStudent(null)} />}
    </div>
  );
}
