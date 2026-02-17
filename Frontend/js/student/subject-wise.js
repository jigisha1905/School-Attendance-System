const API = "http://localhost:5000/api/student/attendance/subject-wise";
const token = localStorage.getItem("token");

async function loadSubjectAttendance() {
  const table = document.getElementById("subjectTable");
  const alertLow = document.getElementById("alertLow");

  table.innerHTML = "";
  alertLow.classList.add("d-none");

  try {
    const res = await fetch(API, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok) {
      table.innerHTML = `
        <tr>
          <td colspan="4" class="text-center text-danger">
            Failed to load data
          </td>
        </tr>`;
      return;
    }

    if (data.length === 0) {
      table.innerHTML = `
        <tr>
          <td colspan="4" class="text-center">
            No attendance records found
          </td>
        </tr>`;
      return;
    }

    let lowAttendance = false;

    data.forEach((s) => {
      const percent = parseFloat(s.percentage);

      if (percent < 75) lowAttendance = true;

      table.innerHTML += `
        <tr class="${percent < 75 ? "table-danger" : ""}">
          <td>${s.subject}</td>
          <td>${s.present}</td>
          <td>${s.total}</td>
          <td>${s.percentage}</td>
        </tr>
      `;
    });

    if (lowAttendance) {
      alertLow.classList.remove("d-none");
    }

  } catch (err) {
    console.error(err);
    table.innerHTML = `
      <tr>
        <td colspan="4" class="text-center text-danger">
          Server error
        </td>
      </tr>`;
  }
}

document.addEventListener("DOMContentLoaded", loadSubjectAttendance);
