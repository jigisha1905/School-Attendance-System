console.log("attendance.js loaded");

const API_URL = "http://localhost:5000/api/admin";
const token = localStorage.getItem("token");

function render(tableId, data) {
  const table = document.getElementById(tableId);
  table.innerHTML = "";

  if (!data.length) {
    table.innerHTML = `
      <tr>
        <td colspan="6" class="text-center">No records found</td>
      </tr>`;
    return;
  }

  data.forEach(a => {
    table.innerHTML += `
      <tr>
        <td>${a.student?.name || "-"}</td>
        <td>${a.class?.name || "-"}</td>
        <td>${a.subject?.name || "-"}</td>
        <td>${a.status}</td>
        <td>${a.markedBy?.name || "-"}</td>
        ${tableId !== "dailyTable" ? `<td>${new Date(a.date).toLocaleDateString()}</td>` : ""}
      </tr>
    `;
  });
}

/* DAILY */
window.getDailyReport = async () => {
  const date = document.getElementById("dailyDate").value;

  const res = await fetch(
    `${API_URL}/reports/daily?date=${date}`,
    { headers: { Authorization: "Bearer " + token } }
  );

  render("dailyTable", await res.json());
};

/* MONTHLY */
window.getMonthlyReport = async () => {
  const value = document.getElementById("monthlyPicker").value;
  const [year, month] = value.split("-");

  const res = await fetch(
    `${API_URL}/reports/monthly?month=${month}&year=${year}`,
    { headers: { Authorization: "Bearer " + token } }
  );

  render("monthlyTable", await res.json());
};

/* YEARLY */
window.getYearlyReport = async () => {
  const year = document.getElementById("yearPicker").value;

  const res = await fetch(
    `${API_URL}/reports/yearly?year=${year}`,
    { headers: { Authorization: "Bearer " + token } }
  );

  render("yearlyTable", await res.json());
};
