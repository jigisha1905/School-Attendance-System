const API = "http://localhost:5000/api/student/attendance";
const token = localStorage.getItem("token");

//load full attendance
async function loadMyAttendance() {
  try {
    const res = await fetch(API, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!data.attendance || !Array.isArray(data.attendance)) {
      alert("Failed to load attendance");
      console.error(data);
      return;
    }
    // ✅ SORT BY DATE (JAN → FEB → MAR)
    data.attendance.sort((a, b) => {
      return new Date(a.date) - new Date(b.date);
    });

    const table = document.getElementById("attendanceTable");
    table.innerHTML = "";

    let present = 0;
    let absent = 0;

    data.attendance.forEach((a) => {
      if (a.status === "present") present++;
      if (a.status === "absent") absent++;

      table.innerHTML += `
        <tr>
          <td>${a.date.split("T")[0]}</td>
          <td>${a.class ? `${a.class.name} ${a.class.section || ""}` : "-"}</td>
          <td>${a.subject ? a.subject.name : "-"}</td>
          <td class="${a.status === "present" ? "text-success" : "text-danger"}">
            ${a.status}
          </td>
        </tr>
      `;
    });

    const total = present + absent;
    const percentage = total === 0 ? 0 : ((present / total) * 100).toFixed(2);

    // SUMMARY
    document.getElementById("totalClasses").innerText = total;
    document.getElementById("presentCount").innerText = present;
    document.getElementById("absentCount").innerText = absent;
    document.getElementById("attendancePercentage").innerText = percentage + "%";

    // ⚠️ ALERT BELOW 75%
    if (percentage < 75) {
      alert("⚠️ Warning: Attendance below 75%");
    }

  } catch (err) {
    console.error(err);
    alert("Server error");
  }
}

document.addEventListener("DOMContentLoaded", loadMyAttendance);
