const API = "http://localhost:5000/api/student/attendance/yearly";
const token = localStorage.getItem("token");

async function loadYearlyAttendance() {
  const year = document.getElementById("yearInput").value;

  const infoMsg = document.getElementById("infoMsg");
  const lowAlert = document.getElementById("lowAlert");
  const reportCard = document.getElementById("reportCard");

  infoMsg.classList.add("d-none");
  lowAlert.classList.add("d-none");
  reportCard.classList.add("d-none");

  if (!year) {
    infoMsg.textContent = "Please enter a year";
    infoMsg.classList.remove("d-none");
    return;
  }

  try {
    const res = await fetch(`${API}?year=${year}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!data.marked) {
      infoMsg.textContent = data.message;
      infoMsg.classList.remove("d-none");
      return;
    }

    document.getElementById("total").textContent = data.totalClasses;
    document.getElementById("present").textContent = data.present;
    document.getElementById("absent").textContent = data.absent;
    document.getElementById("percentage").textContent = data.percentage;

    if (data.lowAttendance) {
      lowAlert.classList.remove("d-none");
    }

    reportCard.classList.remove("d-none");
  } catch (err) {
    infoMsg.textContent = "Server error";
    infoMsg.classList.remove("d-none");
  }
}
