# SmartMoney Backend API

API REST para SmartMoney - Control Inteligente de Gastos Personales.

## Tecnologías

- Node.js v18+
- Express.js
- Supabase (PostgreSQL + Auth)
- Express Validator

## Instalación

1. Clonar el repositorio:
```bash
git clone <repo-url>
cd smartmoney-backend
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
```

Editar `.env` con tus credenciales de Supabase:
- `SUPABASE_URL`: URL de tu proyecto Supabase
- `SUPABASE_ANON_KEY`: Anon key de Supabase
- `SUPABASE_SERVICE_KEY`: Service role key de Supabase

4. Ejecutar scripts SQL en Supabase:
- Ve a la sección SQL Editor en tu dashboard de Supabase
- Ejecuta los scripts en orden (ver carpeta `database/`)

5. Iniciar servidor de desarrollo:
```bash
npm run dev
```

El servidor estará corriendo en `http://localhost:3000`

## Endpoints Principales

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/logout` - Cerrar sesión
- `GET /api/auth/profile` - Obtener perfil del usuario

### Gastos
- `POST /api/gastos` - Crear gasto
- `GET /api/gastos` - Listar gastos (con filtros)
- `GET /api/gastos/:id` - Obtener gasto específico
- `PUT /api/gastos/:id` - Actualizar gasto
- `DELETE /api/gastos/:id` - Eliminar gasto

### Categorías
- `GET /api/categorias` - Listar categorías
- `POST /api/categorias` - Crear categoría personalizada
- `PUT /api/categorias/:id` - Actualizar categoría
- `DELETE /api/categorias/:id` - Eliminar categoría

### Presupuestos
- `POST /api/presupuestos` - Crear presupuesto
- `GET /api/presupuestos` - Listar presupuestos
- `PUT /api/presupuestos/:id` - Actualizar presupuesto
- `DELETE /api/presupuestos/:id` - Eliminar presupuesto

### Dashboard
- `GET /api/dashboard` - Obtener datos del dashboard

### Reportes
- `GET /api/reportes/mensual` - Generar reporte mensual

## Estructura del Proyecto

```
src/
├── modules/              # Módulos funcionales
│   ├── auth/            # Autenticación
│   ├── gastos/          # Gestión de gastos
│   ├── categorias/      # Gestión de categorías
│   ├── presupuestos/    # Gestión de presupuestos
│   ├── dashboard/       # Dashboard y estadísticas
│   └── reportes/        # Generación de reportes
├── middleware/          # Middlewares
├── config/             # Configuración
├── utils/              # Utilidades
└── app.js              # Archivo principal
```

## Autenticación

Todos los endpoints (excepto `/auth/register` y `/auth/login`) requieren autenticación mediante JWT token en el header:

```
Authorization: Bearer <token>
```

## Despliegue en Render

1. Crear cuenta en [Render](https://render.com)
2. Conectar repositorio de GitHub
3. Crear nuevo Web Service
4. Configurar:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Agregar variables de entorno en el dashboard de Render
6. Desplegar

## Scripts Disponibles

- `npm start` - Iniciar servidor en producción
- `npm run dev` - Iniciar servidor en desarrollo con nodemon

## Licencia

ISC