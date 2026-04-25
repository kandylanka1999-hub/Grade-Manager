const express = require("express");
const router  = express.Router();
const Grade   = require("../models/Grade");

// GET all grades (with student info populated)
router.get("/", async (req, res) => {
  try {
    const grades = await Grade.find()
      .populate("student", "name studentId course")  // ← joins student data
      .sort({ createdAt: -1 });
    res.json(grades);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET grades for a specific student
router.get("/student/:studentId", async (req, res) => {
  try {
    const grades = await Grade.find({ student: req.params.studentId })
      .populate("student", "name studentId")
      .sort({ createdAt: -1 });
    res.json(grades);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create grade
router.post("/", async (req, res) => {
  try {
    const grade = new Grade(req.body);
    const saved = await grade.save();
    // Return with student info populated
    const populated = await Grade.findById(saved._id).populate("student", "name studentId");
    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update grade
router.put("/:id", async (req, res) => {
  try {
    // Delete old, create new so pre-save hook recalculates grade letter
    await Grade.findByIdAndDelete(req.params.id);
    const grade   = new Grade({ ...req.body, _id: req.params.id });
    const saved   = await grade.save();
    const populated = await Grade.findById(saved._id).populate("student", "name studentId");
    res.json(populated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE grade
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Grade.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Grade not found" });
    res.json({ message: "Grade deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
