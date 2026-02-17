const API_URL = "http://localhost:5000/api";
const token = localStorage.getItem("token");

const subjectForm = document.getElementById("subjectForm");
const subjectIdInput = document.getElementById("subjectId");
const subjectNameInput = document.getElementById("subjectName");
const classSelect = document.getElementById("classSelect");

const subjectsTable = document.getElementById("subjectsTable");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

// Load classes
async function loadClasses() {
  const res = await fetch(`${API_URL}/admin/classes`, {
    headers: { Authorization: "Bearer " + token },
  });

  const classes = await res.json();
  classSelect.innerHTML = `<option value="">Select Class</option>`;

  classes.forEach((c) => {
    classSelect.innerHTML += `
      <option value="${c._id}">
        ${c.name} - ${c.section}
      </option>`;
  });
}

// Load subjects
async function loadSubjects() {
  const res = await fetch(`${API_URL}/admin/subjects`, {
    headers: { Authorization: "Bearer " + token },
  });

  const subjects = await res.json();
  subjectsTable.innerHTML = "";

  subjects.forEach((s) => {
    subjectsTable.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.class?.name} ${s.class?.section}</td>
        <td>
          <button
            class="btn btn-warning btn-sm me-2"
            onclick="editSubject('${s._id}', '${s.name}', '${s.class?._id}')"
          >
            Edit
          </button>

          <button
            class="btn btn-danger btn-sm"
            onclick="deleteSubject('${s._id}')"
          >
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

// Add / Update subject
subjectForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const subjectId = subjectIdInput.value;
  const name = subjectNameInput.value;
  const classId = classSelect.value;

  const url = subjectId
    ? `${API_URL}/admin/subject/${subjectId}`
    : `${API_URL}/admin/subject`;

  const method = subjectId ? "PUT" : "POST";

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify({ name, classId }),
  });

  if (!res.ok) {
    alert("Operation failed");
    return;
  }

  resetForm();
  loadSubjects();
});

// Edit subject
function editSubject(id, name, classId) {
  subjectIdInput.value = id;
  subjectNameInput.value = name;
  classSelect.value = classId;

  submitBtn.textContent = "Update Subject";
  formTitle.textContent = "Update Subject";
  cancelBtn.classList.remove("d-none");
}

// Cancel update
cancelBtn.addEventListener("click", resetForm);

function resetForm() {
  subjectForm.reset();
  subjectIdInput.value = "";

  submitBtn.textContent = "Add Subject";
  formTitle.textContent = "Add Subject";
  cancelBtn.classList.add("d-none");
}

// Delete subject
async function deleteSubject(id) {
  if (!confirm("Delete this subject?")) return;

  await fetch(`${API_URL}/admin/subject/${id}`, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });

  loadSubjects();
}

// Initial load
loadClasses();
loadSubjects();
