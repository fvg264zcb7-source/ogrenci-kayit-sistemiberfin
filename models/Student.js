const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Öğrenci adı zorunludur."],
      trim: true,
      minlength: [2, "Ad en az 2 karakter olmalıdır."]
    },
    studentNo: {
      type: String,
      required: [true, "Öğrenci numarası zorunludur."],
      trim: true,
      unique: true
    },
    department: {
      type: String,
      required: [true, "Bölüm zorunludur."],
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);