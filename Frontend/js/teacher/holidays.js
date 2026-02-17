const API_BASE = "http://localhost:5000/api/teacher";
const token = localStorage.getItem("token");
// Academic Year Display
function loadAcademicYear() {
  const yearInput = document.getElementById("academicYear");
  if (yearInput) {
    yearInput.value = getAcademicYear();
  }
}

/* ================= LOAD CLASSES ================= */
async function loadClasses() {
  try {
    const res = await fetch(`${API_BASE}/classes`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const classes = await res.json();

    const classHolidaySelect = document.getElementById("classHolidayClass");
    const teacherLeaveSelect = document.getElementById("teacherLeaveClass");

    classes.forEach((cls) => {
      const option1 = document.createElement("option");
      option1.value = cls._id;
      option1.textContent = `${cls.name} ${cls.section || ""}`;

      const option2 = option1.cloneNode(true);

      classHolidaySelect.appendChild(option1);
      teacherLeaveSelect.appendChild(option2);
    });
  } catch (err) {
    alert("Failed to load classes");
    console.error(err);
  }
}

/* ================= LOAD CLASS HOLIDAYS ================= */
async function loadClassHolidays(classId) {
  const table = document.getElementById("classHolidayTable");
  table.innerHTML = "";

  try {
    const res = await fetch(
      `${API_BASE}/attendance/holiday?classId=${classId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await res.json();

    if (data.length === 0) {
      table.innerHTML = `
        <tr>
          <td colspan="2" class="text-center">No holidays found</td>
        </tr>`;
      return;
    }

    data.forEach((h) => {
      table.innerHTML += `
        <tr>
          <td>${h.date.split("T")[0]}</td>
          <td>${h.reason}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.error(err);
    table.innerHTML = `
      <tr>
        <td colspan="2" class="text-center text-danger">
          Failed to load holidays
        </td>
      </tr>`;
  }
}

/* ================= LOAD TEACHER LEAVES ================= */
async function loadTeacherLeaves() {
  const table = document.getElementById("teacherLeaveTable");
  table.innerHTML = "";

  try {
    const res = await fetch(`${API_BASE}/attendance/leave`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();

    if (data.length === 0) {
      table.innerHTML = `
        <tr>
          <td colspan="2" class="text-center">No leave records</td>
        </tr>`;
      return;
    }

    data.forEach((l) => {
      table.innerHTML += `
        <tr>
          <td>${l.date.split("T")[0]}</td>
          <td>${l.reason}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.error(err);
    table.innerHTML = `
      <tr>
        <td colspan="2" class="text-center text-danger">
          Failed to load leaves
        </td>
      </tr>`;
  }
}

/* ================= MARK CLASS HOLIDAY ================= */
async function markClassHoliday() {
  const classId = document.getElementById("classHolidayClass").value;
  const date = document.getElementById("classHolidayDate").value;
  const reason = document.getElementById("classHolidayReason").value.trim();

  if (!classId || !date || !reason) {
    alert("❌ Class, date and reason are required");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/attendance/holiday`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ classId, date, reason }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert("✅ Class holiday marked successfully");

    /* 🔴 NEW: reload holidays for selected class */
    loadClassHolidays(classId);

  } catch (err) {
    alert("Something went wrong");
    console.error(err);
  }
}

/* ================= MARK TEACHER LEAVE ================= */
async function markTeacherLeave() {
  const classId = document.getElementById("teacherLeaveClass").value;
  const date = document.getElementById("teacherLeaveDate").value;
  const reason = document.getElementById("teacherLeaveReason").value.trim();

  if (!classId || !date || !reason) {
    alert("❌ Class, date and reason are required");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/attendance/leave`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ classId, date, reason }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert("✅ Teacher leave marked successfully");

    /* 🔴 NEW: reload leave list */
    loadTeacherLeaves();

  } catch (err) {
    alert("Something went wrong");
    console.error(err);
  }
}

/* ================= INIT ================= */
document.addEventListener("DOMContentLoaded", () => {
  loadClasses();
  loadTeacherLeaves();
  loadAcademicYear();

  document
    .getElementById("classHolidayClass")
    .addEventListener("change", (e) => {
      if (e.target.value) {
        loadClassHolidays(e.target.value);
      }
    });
});
