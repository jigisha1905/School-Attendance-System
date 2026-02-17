// ================= LOGIN (KEEP AS-IS) =================
const loginForm = document.getElementById("loginForm");
const errorText = document.getElementById("error");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        errorText.innerText = data.message || "Login failed";
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      if (data.role === "admin") {
        window.location.href = "./admin/dashboard.html";
      } else if (data.role === "teacher") {
        window.location.href = "./teacher/dashboard.html";
      } else {
        window.location.href = "./student/dashboard.html";
      }
    } catch (err) {
      errorText.innerText = "Server error";
    }
  });
}

// ================= PAGE PROTECTION =================
function requireAuth(requiredRole) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || !role) {
    window.location.href = "../index.html";
    return;
  }

  if (requiredRole && role !== requiredRole) {
    alert("Access denied");
    window.location.href = "../index.html";
  }
}

// ================= LOGOUT =================
function logout() {
  localStorage.clear();
  window.location.href = "../index.html";
}
