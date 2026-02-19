# Inventario API (Login + Dashboard)

Proyecto en **JavaScript (Node.js + Express)** con:
- **POST /api/auth/login** (JWT) y selección de rol: `administrativo` / `colaborador`
- **GET /api/dashboard** protegido por JWT
- **GET /api/health** para verificación del servicio
- Frontend estático en `/public` con:
  - `login.html` (logo semi redondo centrado + botones de rol)
  - `dashboard.html` (logo semi redondo a la izquierda)

## Requisitos
- Node.js 18+ recomendado

## Instalación
```bash
npm install
```

## Variables de entorno
Crea `.env`:
```env
PORT=3000
JWT_SECRET=CAMBIA_ESTE_SECRETO_EN_PRODUCCION
JWT_EXPIRES_IN=2h
```

## Ejecutar
```bash
npm start
```

Abrir:
- http://localhost:3000/login.html

## Credenciales de prueba
- Email: oscarbahamon@gmail.com
- Password: 123456
- Rol: administrativo o colaborador

> Nota: En producción el rol no debería venir del cliente.
