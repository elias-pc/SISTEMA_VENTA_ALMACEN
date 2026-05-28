# Sistema de Ventas y Almacén

Proyecto completo de un sistema de ventas con backend REST en Node.js/Express y SQL Server, y frontend en React + Vite + Tailwind.

## Estructura del proyecto

- `backend/`: servidor API REST, conexión a SQL Server, autenticación JWT, CRUD de productos, categorías, clientes, proveedores, compras, ventas, inventario, caja y reportes.
- `frontend/`: aplicación React con páginas de login, dashboard y gestión de inventario/ventas.
- `SQLQuery1.sql`, `SQLQuery3.sql`: consultas SQL adicionales.

## Backend

### Requisitos

- Node.js 18+ instalado
- SQL Server en ejecución
- `backend/.env` configurado con las credenciales de conexión

### Variables de entorno

Crea un archivo `backend/.env` con los siguientes valores:

```env
PORT=3000
DB_USER=sa
DB_PASSWORD=123
DB_SERVER=localhost
DB_DATABASE=sistema_tienda
DB_PORT=1433
JWT_SECRET=mi_clave_secreta
```

Ajusta según tu instalación de SQL Server.

### Instalación

```bash
cd backend
npm install
```

### Iniciar servidor

```bash
cd backend
npm run dev
```

El servidor se espera en `http://localhost:3000`.

### Base de datos y credenciales iniciales

Al iniciar el backend se crea automáticamente la estructura de tablas y algunos datos iniciales si no existen.

- Tabla de usuarios: `dbo.usuarios`
- Usuario administrador inicial:
  - Email: `admin@tienda.com`
  - Password: `admin123`
- Tabla de roles: `dbo.roles`

Si la tabla `usuarios` ya existe, no se recrea.

## Frontend

### Requisitos

- Node.js 18+ instalado

### Instalación

```bash
cd frontend
npm install
```

### Iniciar frontend

```bash
cd frontend
npm run dev
```

Por defecto, la aplicación React se sirve en `http://localhost:5173`.

### Configuración de API

El frontend debe apuntar a la URL del backend. En `frontend/.env` define:

```env
VITE_API_URL=http://localhost:3000/api
```

## Autenticación

El backend usa JWT para autenticación.

### Endpoints principales

- `POST /api/auth/login` — iniciar sesión
- `POST /api/auth/register` — crear nuevo usuario
- `GET /api/auth/profile` — obtener perfil (requiere token)

### Crear un nuevo usuario

Puedes registrar un usuario usando el endpoint de registro:

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Usuario Prueba","email":"prueba@localhost","password":"secret123","rol_id":1}'
```

El backend guarda la contraseña de forma segura usando `bcrypt`.

## Notas adicionales

- La tabla `dbo.usuarios` almacena las credenciales y el hash de la contraseña.
- Las rutas protegidas requieren enviar el token en el header `Authorization: Bearer <token>`.
- Si necesitas ajustar permisos o roles, modifica las tablas `roles` y `usuarios` en SQL Server.

## Contacto

Este README es una guía básica para poner en marcha el sistema. Si necesitas ayuda con la configuración de SQL Server o la conexión, revisa los valores de `backend/.env` y asegúrate de que tu instancia de SQL Server acepta conexiones TCP/IP.
