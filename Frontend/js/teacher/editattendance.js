const token = localStorage.getItem("token");
const API = "http://localhost:5000/api";

let attendanceChanges = {};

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
      </option>`;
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
    select.innerHTML += `<option value="${s._id}">${s.name}</option>`;
  });
}

/* ================= LOAD ATTENDANCE ================= */
async function loadAttendance() {
  const classId = classSelect.value;
  const subjectId = subjectSelect.value;
  const date = attendanceDate.value;

  if (!classId || !subjectId || !date) {
    alert("Please select class, subject and date");
    return;
  }

  const res = await fetch(
    `${API}/teacher/attendance/day?classId=${classId}&subjectId=${subjectId}&date=${date}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  const data = await res.json();
  const tbody = document.getElementById("attendanceTable");

  tbody.innerHTML = "";
  attendanceChanges = {};

  if (!data.students || data.students.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" class="text-center">No attendance found</td></tr>`;
    return;
  }

  data.students.forEach((s, index) => {
    tbody.innerHTML += `
      <tr id="row-${s.attendanceId}">
        <td>${index + 1}</td>
        <td>${s.name}</td>
        <td>
          <span id="status-${s.attendanceId}"
            class="badge ${s.status === "present" ? "bg-success" : "bg-danger"}">
            ${s.status}
          </span>
        </td>
        <td>
          <button class="btn btn-success btn-sm"
            onclick="setStatus('${s.attendanceId}', 'present')">
            Present
          </button>
          <button class="btn btn-danger btn-sm"
            onclick="setStatus('${s.attendanceId}', 'absent')">
            Absent
          </button>
        </td>
      </tr>
    `;
  });
}

/* ================= SET STATUS ================= */
function setStatus(attendanceId, status) {
  attendanceChanges[attendanceId] = status;

  const badge = document.getElementById(`status-${attendanceId}`);
  badge.textContent = status;
  badge.className = `badge ${status === "present" ? "bg-success" : "bg-danger"}`;
}

/* ================= SUBMIT EDITS ================= */
async function submitEdits() {
  const ids = Object.keys(attendanceChanges);

  if (ids.length === 0) {
    alert("No changes made");
    return;
  }

  for (let id of ids) {
    await fetch(`${API}/teacher/attendance/edit`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        attendanceId: id,
        status: attendanceChanges[id],
      }),
    });
  }

  alert("✅ Attendance updated successfully");
  loadAttendance();
}
