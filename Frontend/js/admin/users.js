const API_URL = "http://localhost:5000/api";
const token = localStorage.getItem("token");

const userForm = document.getElementById("userForm");
const userIdInput = document.getElementById("userId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const roleSelect = document.getElementById("role");

const teachersTable = document.getElementById("teachersTable");
const studentsTable = document.getElementById("studentsTable");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

// Load users
async function loadUsers() {
  const res = await fetch(`${API_URL}/admin/users`, {
    headers: { Authorization: "Bearer " + token },
  });

  const users = await res.json();
  teachersTable.innerHTML = "";
  studentsTable.innerHTML = "";

  users.forEach((u) => {
    const row = `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>
          <button class="btn btn-warning btn-sm me-2"
            onclick="editUser('${u._id}','${u.name}','${u.email}','${u.role}')">
            Edit
          </button>
          <button class="btn btn-danger btn-sm"
            onclick="deleteUser('${u._id}')">
            Delete
          </button>
        </td>
      </tr>
    `;

    if (u.role === "teacher") {
      teachersTable.innerHTML += row;
    } else {
      studentsTable.innerHTML += row;
    }
  });
}

// Add / Update user
userForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const userId = userIdInput.value;
  const payload = {
    name: nameInput.value,
    email: emailInput.value,
    role: roleSelect.value,
  };

  if (!userId) payload.password = passwordInput.value;

  const url = userId
    ? `${API_URL}/admin/users/${userId}`
    : `${API_URL}/admin/users`;

  const method = userId ? "PUT" : "POST";

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    alert("Operation failed");
    return;
  }

  resetForm();
  loadUsers();
});

// Edit user
function editUser(id, name, email, role) {
  userIdInput.value = id;
  nameInput.value = name;
  emailInput.value = email;
  roleSelect.value = role;

  passwordInput.value = "";
  passwordInput.disabled = true;

  submitBtn.textContent = "Update User";
  formTitle.textContent = "Update User";
  cancelBtn.classList.remove("d-none");
}

// Cancel edit
cancelBtn.addEventListener("click", resetForm);

function resetForm() {
  userForm.reset();
  userIdInput.value = "";
  passwordInput.disabled = false;

  submitBtn.textContent = "Add User";
  formTitle.textContent = "Add User";
  cancelBtn.classList.add("d-none");
}

// Delete user
async function deleteUser(id) {
  if (!confirm("Delete this user?")) return;

  await fetch(`${API_URL}/admin/users/${id}`, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });

  loadUsers();
}

// Initial load
loadUsers();
