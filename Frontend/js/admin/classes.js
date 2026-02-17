const API_URL = "http://localhost:5000/api";
const token = localStorage.getItem("token");

const form = document.getElementById("classForm");
const tableBody = document.getElementById("classTableBody");

console.log("Classes JS loaded");

// ADD CLASS
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("className").value;
  const section = document.getElementById("section").value;

  const res = await fetch(`${API_URL}/admin/classes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify({ name, section }),
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.message || "Failed to add class");
    return;
  }

  alert("Class added successfully");
  form.reset();
  loadClasses();
});

// LOAD CLASSES
async function loadClasses() {
  const res = await fetch(`${API_URL}/admin/classes`, {
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  const classes = await res.json();
  tableBody.innerHTML = "";

  classes.forEach((c) => {
    tableBody.innerHTML += `
      <tr>
        <td>
          <input
            class="form-control"
            value="${c.name}"
            id="name-${c._id}"
          />
        </td>
        <td>
          <input
            class="form-control"
            value="${c.section}"
            id="section-${c._id}"
          />
        </td>
        <td>
          <button
            class="btn btn-danger btn-sm"
            onclick="deleteClass('${c._id}')"
          >
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

// DELETE CLASS
async function deleteClass(id) {
  if (!confirm("Are you sure you want to delete this class?")) return;

  await fetch(`${API_URL}/admin/classes/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  loadClasses();
}

// Initial load
loadClasses();
