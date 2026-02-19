// server.js
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const path = require("path");

const app = express();

// Seguridad y middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Servir frontend estático
app.use(express.static(path.join(__dirname, "public")));

// ====== Usuario de práctica (según requisito) ======
// Email: oscarbahamon@gmail.com
// Password: 123456
// Rol: administrativo o colaborador (seleccionado en login)
const USER_EMAIL = "oscarbahamon@gmail.com";
const PASSWORD_HASH = bcrypt.hashSync("123456", 10);
const ALLOWED_ROLES = ["administrativo", "colaborador"];

// Utilidad para firmar JWT
function signToken(payload) {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || "2h";
  return jwt.sign(payload, secret, { expiresIn });
}

// Middleware de autenticación JWT
function authRequired(req, res, next) {
  const auth = req.headers.authorization || "";
  const [type, token] = auth.split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({
      ok: false,
      error: "Token faltante. Use Authorization: Bearer <token>.",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (e) {
    return res.status(401).json({ ok: false, error: "Token inválido o expirado." });
  }
}

// ====== Health Check ======
app.get("/api/health", (req, res) => {
  res.json({ ok: true, status: "UP", timestamp: new Date().toISOString() });
});

// ====== Login ======
app.post("/api/auth/login", (req, res) => {
  const { email, password, role } = req.body || {};

  // Validaciones mínimas
  if (!email || !password || !role) {
    return res.status(400).json({
      ok: false,
      error: "Debe enviar email, password y role.",
      example: { email: USER_EMAIL, password: "123456", role: "administrativo" },
    });
  }

  if (email !== USER_EMAIL) {
    return res.status(401).json({ ok: false, error: "Credenciales inválidas." });
  }

  const passOk = bcrypt.compareSync(password, PASSWORD_HASH);
  if (!passOk) {
    return res.status(401).json({ ok: false, error: "Credenciales inválidas." });
  }

  if (!ALLOWED_ROLES.includes(role)) {
    return res.status(400).json({
      ok: false,
      error: "Rol inválido. Use 'administrativo' o 'colaborador'.",
    });
  }

  // En producción, el rol NO debería venir del cliente.
  const token = signToken({
    sub: "user-oscar-001",
    email,
    role,
  });

  return res.json({
    ok: true,
    message: "Login exitoso",
    token,
    user: { email, role },
  });
});

// ====== Dashboard protegido ======
app.get("/api/dashboard", authRequired, (req, res) => {
  const { email, role } = req.user;

  // Módulos según rol
  const baseModules = ["categorias", "productos", "alertas_stock"];
  const adminModules = ["reportes", "usuarios", "auditoria"];

  const modules = role === "administrativo"
    ? [...baseModules, ...adminModules]
    : baseModules;

  res.json({
    ok: true,
    dashboard: {
      title: "Sistema de Inventario en la Nube",
      user: { email, role },
      modules,
    },
  });
});

// Arranque
const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`Servidor listo en http://localhost:${port}`);
});
