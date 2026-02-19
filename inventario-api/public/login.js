let selectedRole = null;

const btnAdmin = document.getElementById("btnAdmin");
const btnColab = document.getElementById("btnColab");
const btnLogin = document.getElementById("btnLogin");

const emailEl = document.getElementById("email");
const passEl = document.getElementById("password");
const errorEl = document.getElementById("error");

function setRole(role) {
  selectedRole = role;
  btnAdmin.classList.toggle("active", role === "administrativo");
  btnColab.classList.toggle("active", role === "colaborador");
}

btnAdmin.addEventListener("click", () => setRole("administrativo"));
btnColab.addEventListener("click", () => setRole("colaborador"));

// Rol por defecto (puedes cambiarlo)
setRole("administrativo");

btnLogin.addEventListener("click", async () => {
  errorEl.textContent = "";

  const payload = {
    email: emailEl.value.trim(),
    password: passEl.value,
    role: selectedRole,
  };

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!data.ok) {
      errorEl.textContent = data.error || "Error de autenticación.";
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.user.role);
    window.location.href = "/dashboard.html";
  } catch (e) {
    errorEl.textContent = "No se pudo conectar con la API.";
  }
});
