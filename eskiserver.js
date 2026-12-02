require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Student = require("./models/Student");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Öğrencileri listele
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Öğrenciler getirilemedi." });
  }
});

// Yeni öğrenci ekle
app.post("/api/students", async (req, res) => {
  try {
    const { name, studentNo, department } = req.body;
    const student = await Student.create({ name, studentNo, department });
    res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Bu öğrenci numarası zaten kayıtlı." });
    }
    res.status(400).json({ message: error.message || "Öğrenci eklenemedi." });
  }
});

// Öğrenci bilgilerini güncelle
app.put("/api/students/:id", async (req, res) => {
  try {
    const { name, studentNo, department } = req.body;
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, studentNo, department },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Öğrenci bulunamadı." });
    }
    res.json(student);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Bu öğrenci numarası başka bir kayıtta kullanılıyor." });
    }
    res.status(400).json({ message: error.message || "Öğrenci güncellenemedi." });
  }
});

// Öğrenciyi sil
app.delete("/api/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Öğrenci bulunamadı." });
    }
    res.json({ message: "Öğrenci başarıyla silindi." });
  } catch (error) {
    res.status(400).json({ message: "Geçersiz öğrenci ID'si." });
  }
});

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB bağlantısı başarılı.");
    app.listen(PORT, () => {
      console.log(`Uygulama çalışıyor: http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB bağlantı hatası:", error.message);
    process.exit(1);
  });