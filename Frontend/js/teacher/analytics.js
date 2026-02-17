const token = localStorage.getItem("token");
const API = "http://localhost:5000/api";

/* ================= PAGE LOAD ================= */
document.addEventListener("DOMContentLoaded", () => {
  loadClasses();
  loadSubjects();
  loadAcademicYear();
});
function loadAcademicYear() {
  const yearInput = document.getElementById("academicYear");
  if (yearInput) {
    yearInput.value = getAcademicYear();
  }
}

/* ================= LOAD CLASSES ================= */
async function loadClasses() {
  const res = await fetch(`${API}/teacher/classes`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();

  const select = document.getElementById("classSelect");
  select.innerHTML = `<option value="">Select Class</option>`;

  data.forEach((c) => {
    select.innerHTML += `
      <option value="${c._id}">
        ${c.name} - ${c.section}
      </option>
    `;
  });
}

/* ================= LOAD SUBJECTS ================= */
async function loadSubjects() {
  const res = await fetch(`${API}/teacher/subjects`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();

  const select = document.getElementById("subjectSelect");
  select.innerHTML = `<option value="">Select Subject</option>`;

  data.forEach((s) => {
    select.innerHTML += `
      <option value="${s._id}">${s.name}</option>
    `;
  });
}

/* ================= LOAD ANALYTICS ================= */
async function loadAnalytics() {
  const classId = classSelect.value;
  const subjectId = subjectSelect.value;
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;

  if (!classId || !subjectId || !startDate || !endDate) {
    alert("Please select all fields");
    return;
  }

  const res = await fetch(
    `${API}/teacher/attendance/analytics?classId=${classId}&subjectId=${subjectId}&startDate=${startDate}&endDate=${endDate}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  const data = await res.json();

  if (res.status !== 200) {
    alert(data.message || "Failed to fetch analytics");
    return;
  }

  document.getElementById("total").innerText = data.totalRecords;
  document.getElementById("present").innerText = data.present;
  document.getElementById("absent").innerText = data.absent;
  document.getElementById("percentage").innerText = data.percentage;

  document.getElementById("resultCard").style.display = "block";
}
