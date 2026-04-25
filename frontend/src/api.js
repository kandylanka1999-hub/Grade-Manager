import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

// ── Students ───────────────────────────────────────────────────────────────
export const getStudents    = ()         => API.get("/students");
export const getStudent     = (id)       => API.get(`/students/${id}`);
export const createStudent  = (data)     => API.post("/students", data);
export const updateStudent  = (id, data) => API.put(`/students/${id}`, data);
export const deleteStudent  = (id)       => API.delete(`/students/${id}`);

// ── Grades ─────────────────────────────────────────────────────────────────
export const getGrades            = ()         => API.get("/grades");
export const getGradesForStudent  = (sid)      => API.get(`/grades/student/${sid}`);
export const createGrade          = (data)     => API.post("/grades", data);
export const updateGrade          = (id, data) => API.put(`/grades/${id}`, data);
export const deleteGrade          = (id)       => API.delete(`/grades/${id}`);
