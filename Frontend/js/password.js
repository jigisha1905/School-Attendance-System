// Forgot Password
const forgotForm = document.getElementById("forgotForm");

if (forgotForm) {
  forgotForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;

    const res = await fetch(`${API_URL}/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Reset token generated. Check console.");
      console.log("Token:", data.resetToken);
    } else {
      alert(data.message);
    }
  });
}


// Reset Password
const resetForm = document.getElementById("resetForm");

if (resetForm) {
  resetForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const token = document.getElementById("token").value;
    const newPassword = document.getElementById("newPassword").value;

    const res = await fetch(`${API_URL}/auth/reset-password/${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newPassword })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Password Reset Successful!");
      window.location.href = "index.html";
    } else {
      alert(data.message);
    }
  });
}
