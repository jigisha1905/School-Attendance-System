const API_URL = "http://localhost:5000/api/admin";

async function downloadFile(url, filename) {
  const token = localStorage.getItem("token");

  const res = await fetch(url, {
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  if (!res.ok) {
    alert("Download failed");
    return;
  }

  const blob = await res.blob();
  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

// Excel
document.getElementById("excelBtn").addEventListener("click", () => {
  downloadFile(`${API_URL}/export/excel`, "attendance.xlsx");
});

// PDF
document.getElementById("pdfBtn").addEventListener("click", () => {
  downloadFile(`${API_URL}/export/pdf`, "attendance.pdf");
});

