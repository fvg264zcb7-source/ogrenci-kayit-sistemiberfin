
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let students = [];
let nextId = 1;

// Öğrencileri listele
app.get("/api/students", (req, res) => {
  res.json(students);
});

// Öğrenci ekle
app.post("/api/students", (req, res) => {
  const { name, studentNo, department } = req.body;

  if (!name || !studentNo || !department) {
    return res.status(400).json({
      message: "Tüm alanları doldurun."
    });
  }

  const student = {
    _id: String(nextId++),
    name,
    studentNo,
    department
  };

  students.push(student);

  res.status(201).json(student);
});

// Öğrenci güncelle
app.put("/api/students/:id", (req, res) => {
  const student = students.find(
    (s) => s._id === req.params.id
  );

  if (!student) {
    return res.status(404).json({
      message: "Öğrenci bulunamadı."
    });
  }

  const { name, studentNo, department } = req.body;

  if (!name || !studentNo || !department) {
    return res.status(400).json({
      message: "Tüm alanları doldurun."
    });
  }

  student.name = name;
  student.studentNo = studentNo;
  student.department = department;

  res.json(student);
});

// Öğrenci sil
app.delete("/api/students/:id", (req, res) => {
  const oldLength = students.length;

  students = students.filter(
    (s) => s._id !== req.params.id
  );

  if (students.length === oldLength) {
    return res.status(404).json({
      message: "Öğrenci bulunamadı."
    });
  }

  res.json({
    message: "Öğrenci başarıyla silindi."
  });
});

app.listen(PORT, () => {
  console.log(
    "Uygulama hazır: http://localhost:" + PORT
  );
});
