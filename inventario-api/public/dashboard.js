const token = localStorage.getItem("token");
const role = localStorage.getItem("role") || "-";

const roleBadge = document.getElementById("roleBadge");
const info = document.getElementById("info");
const modulesEl = document.getElementById("modules");
const btnLogout = document.getElementById("btnLogout");

roleBadge.textContent = `Rol: ${role}`;

btnLogout.addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  window.location.href = "/login.html";
});

async function loadDashboard() {
  if (!token) {
    window.location.href = "/login.html";
    return;
  }

  try {
    const res = await fetch("/api/dashboard", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();

    if (!data.ok) {
      info.textContent = "Sesión inválida. Vuelve a iniciar sesión.";
      localStorage.removeItem("token");
      return;
    }

    info.textContent = `Usuario: ${data.dashboard.user.email}`;
    modulesEl.innerHTML = "";
    data.dashboard.modules.forEach((m) => {
      const div = document.createElement("div");
      div.className = "item";
      div.textContent = `Módulo: ${m}`;
      modulesEl.appendChild(div);
    });
  } catch (e) {
    info.textContent = "No se pudo cargar el dashboard.";
  }
}

loadDashboard();
