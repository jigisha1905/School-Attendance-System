const API = "http://localhost:5000/api/student/attendance/monthly";
const token = localStorage.getItem("token");

async function loadMonthlyAttendance() {
  const month = document.getElementById("month").value;
  const year = document.getElementById("year").value;

  const resultCard = document.getElementById("resultCard");
  const warning = document.getElementById("warningMsg");
  const notMarkedMsg = document.getElementById("notMarkedMsg");

  // reset UI
  resultCard.classList.add("d-none");
  warning.classList.add("d-none");
  notMarkedMsg.classList.add("d-none");

  if (!month || !year) {
    alert("Please select month and year");
    return;
  }

  try {
    const res = await fetch(`${API}?month=${month}&year=${year}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Failed to load data");
      return;
    }

    // 🔴 IMPORTANT FIX
    if (data.totalDays === 0) {
      notMarkedMsg.classList.remove("d-none");
      return;
    }

    // show result
    resultCard.classList.remove("d-none");

    document.getElementById("totalDays").innerText = data.totalDays;
    document.getElementById("presentDays").innerText = data.presentDays;
    document.getElementById("absentDays").innerText = data.absentDays;
    document.getElementById("percentage").innerText = data.percentage;

    const percentValue = parseFloat(data.percentage);

    if (percentValue < 75) {
      warning.classList.remove("d-none");
    }

  } catch (err) {
    console.error(err);
    alert("Server error");
  }
}
