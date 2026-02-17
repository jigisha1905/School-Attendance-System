const token = localStorage.getItem("token");
const API = "http://localhost:5000/api";

let attendanceList = []; // { studentId, studentName, status }

document.addEventListener("DOMContentLoaded", () => {
  loadClasses();
  loadSubjects();
  loadAcademicYear();
});
// Academic Year Display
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

  const classes = await res.json();
  const select = document.getElementById("classSelect");

  select.innerHTML = `<option value="">Select Class</option>`;

  classes.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c._id;
    opt.textContent = `${c.name} - ${c.section}`;
    select.appendChild(opt);
  });
}

/* ================= LOAD SUBJECTS ================= */
async function loadSubjects() {
  const res = await fetch(`${API}/teacher/subjects`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const subjects = await res.json();
  const select = document.getElementById("subjectSelect");

  select.innerHTML = `<option value="">Select Subject</option>`;

  subjects.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s._id;
    opt.textContent = s.name;
    select.appendChild(opt);
  });
}

/* ================= LOAD STUDENTS ================= */
async function loadStudents() {
  const classId = document.getElementById("classSelect").value;
  if (!classId) return;

  const res = await fetch(`${API}/teacher/students`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const students = await res.json();

  attendanceList = students.map((s) => ({
    studentId: s._id,
    studentName: s.name,
    status: "absent", // default
  }));

  renderAttendanceTable();
}

/* ================= RENDER TABLE ================= */
function renderAttendanceTable() {
  const tbody = document.getElementById("attendanceTable");
  tbody.innerHTML = "";

  attendanceList.forEach((s, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${s.studentName}</td>
        <td>
          <span class="badge ${
            s.status === "present" ? "bg-success" : "bg-danger"
          }">
            ${s.status}
          </span>
        </td>
        <td>
          <button class="btn btn-success btn-sm me-2"
            onclick="setStatus('${s.studentId}', 'present')">
            Present
          </button>
          <button class="btn btn-danger btn-sm"
            onclick="setStatus('${s.studentId}', 'absent')">
            Absent
          </button>
        </td>
      </tr>
    `;
  });
}

/* ================= SET STATUS ================= */
function setStatus(studentId, status) {
  const student = attendanceList.find((s) => s.studentId === studentId);
  if (student) {
    student.status = status;
    renderAttendanceTable();
  }
}

/* ================= SUBMIT ATTENDANCE ================= */
async function submitAttendance() {
  const classId = document.getElementById("classSelect").value;
  const subjectId = document.getElementById("subjectSelect").value;
  const date = document.getElementById("attendanceDate").value;

  if (!classId || !subjectId || !date) {
    alert("Class, Subject and Date are required");
    return;
  }

  const payload = {
    classId,
    subjectId,
    date,
    students: attendanceList.map((s) => ({
      studentId: s.studentId,
      status: s.status,
    })),
  };

  const res = await fetch(`${API}/teacher/attendance/mark`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify(payload),
});

  const data = await res.json();

  if (!res.ok) {
    alert(data.message || "Failed to mark attendance");
    return;
  }

  alert("✅ Attendance marked successfully");
}
