const mongoose = require("mongoose");

const gradeSchema = new mongoose.Schema(
  {
    // Reference to Student — this is what makes it "advanced"
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    grade: {
      type: String,
      enum: ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "D", "F"],
    },
    semester: {
      type: String,
      required: true,
      enum: ["Semester 1", "Semester 2"],
    },
    academicYear: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// Auto-calculate grade from score before saving
gradeSchema.pre("save", function (next) {
  const s = this.score;
  if      (s >= 97) this.grade = "A+";
  else if (s >= 93) this.grade = "A";
  else if (s >= 90) this.grade = "A-";
  else if (s >= 87) this.grade = "B+";
  else if (s >= 83) this.grade = "B";
  else if (s >= 80) this.grade = "B-";
  else if (s >= 77) this.grade = "C+";
  else if (s >= 70) this.grade = "C";
  else if (s >= 60) this.grade = "D";
  else               this.grade = "F";
  next();
});

module.exports = mongoose.model("Grade", gradeSchema);
