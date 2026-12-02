const form = document.getElementById("studentForm");
const studentId = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const studentNoInput = document.getElementById("studentNo");
const departmentInput = document.getElementById("department");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");
const count = document.getElementById("count");

function showMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? "#c43e4b" : "#6268d9";
}

async function loadStudents() {
  try {
    const response = await fetch("/api/students");
    const students = await response.json();
    count.textContent = `${students.length} kayıt`;

    if (!students.length) {
      studentList.innerHTML = '<tr><td colspan="4" class="empty">Henüz öğrenci kaydı yok.</td></tr>';
      return;
    }

    studentList.innerHTML = students.map((student) => `
      <tr>
        <td>${escapeHtml(student.name)}</td>
        <td>${escapeHtml(student.studentNo)}</td>
        <td>${escapeHtml(student.department)}</td>
        <td>
          <button class="small" onclick="editStudent('${student._id}')">Düzenle</button>
          <button class="small danger" onclick="deleteStudent('${student._id}')">Sil</button>
        </td>
      </tr>
    `).join("");
  } catch {
    showMessage("Kayıtlar yüklenemedi. Sunucunun çalıştığını kontrol edin.", true);
  }
}

// Kullanıcı girdilerinin HTML olarak çalışmasını önler
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = {
    name: nameInput.value.trim(),
    studentNo: studentNoInput.value.trim(),
    department: departmentInput.value.trim()
  };
  const editing = Boolean(studentId.value);
  const url = editing ? `/api/students/${studentId.value}` : "/api/students";

  try {
    const response = await fetch(url, {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();

    if (!response.ok) throw new Error(result.message || "İşlem başarısız.");

    showMessage(editing ? "Öğrenci bilgileri güncellendi." : "Öğrenci başarıyla eklendi.");
    resetForm();
    loadStudents();
  } catch (error) {
    showMessage(error.message, true);
  }
});

async function editStudent(id) {
  try {
    const response = await fetch("/api/students");
    const students = await response.json();
    const student = students.find((item) => item._id === id);
    if (!student) return showMessage("Öğrenci bulunamadı.", true);

    studentId.value = student._id;
    nameInput.value = student.name;
    studentNoInput.value = student.studentNo;
    departmentInput.value = student.department;
    formTitle.textContent = "Öğrenci Bilgilerini Güncelle";
    saveBtn.textContent = "Bilgileri Güncelle";
    cancelBtn.classList.remove("hidden");
    nameInput.focus();
    showMessage("Düzenleme modundasınız.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch {
    showMessage("Öğrenci bilgileri alınamadı.", true);
  }
}

async function deleteStudent(id) {
  if (!confirm("Bu öğrenciyi silmek istediğinize emin misiniz?")) return;
  try {
    const response = await fetch(`/api/students/${id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Silme işlemi başarısız.");
    showMessage("Öğrenci silindi.");
    loadStudents();
  } catch (error) {
    showMessage(error.message, true);
  }
}

function resetForm() {
  form.reset();
  studentId.value = "";
  formTitle.textContent = "Yeni Öğrenci Ekle";
  saveBtn.textContent = "Öğrenci Ekle";
  cancelBtn.classList.add("hidden");
}

cancelBtn.addEventListener("click", resetForm);
loadStudents();