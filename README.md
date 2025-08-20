# 📚 Sistema de Gestión de Bibliotecas – API REST

API RESTful completa para gestión de bibliotecas, construida con **Node.js**, **Express**, **PostgreSQL** y **JWT**. Incluye autenticación, CRUD de libros, documentación con Swagger y una interfaz web ligera para pruebas.

> Autor: **Daniel Ortiz – Desarrollador Full Stack**  
> Licencia: Este proyecto fue desarrollado para evaluación técnica y demostración de habilidades.

---

## 🧭 Tabla de Contenidos
- [Características Principales](#-características-principales)
- [Stack Tecnológico](#-stack-tecnológico)
- [Arquitectura y Estructura](#-arquitectura-y-estructura)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Autenticación (JWT)](#-autenticación-jwt)
- [Endpoints de la API](#-endpoints-de-la-api)
- [Interfaz Web Integrada](#-interfaz-web-integrada)
- [Documentación Interactiva (Swagger)](#-documentación-interactiva-swagger)
- [Flujo de Trabajo de Desarrollo](#-flujo-de-trabajo-de-desarrollo)
- [Mejoras Futuras](#-mejoras-futuras)
- [FAQ / Troubleshooting](#-faq--troubleshooting)
- [Scripts de NPM sugeridos](#-scripts-de-npm-sugeridos)
- [Licencia](#-licencia)

---

## ✅ Características Principales

- 🔐 **Autenticación segura con JWT (JSON Web Tokens)**
- 📘 **CRUD completo de libros** (Crear, Leer, Actualizar, Eliminar)
- 🗃️ **Base de datos PostgreSQL** con **Sequelize ORM**
- 📖 **Documentación automática con Swagger/OpenAPI**
- 🧪 **Interfaz web integrada** para pruebas rápidas
- 🧱 **Arquitectura escalable y mantenible** (MVC + Middlewares)
- 🧰 **Validación de datos y manejo de errores** consistentes

---

## 🧰 Stack Tecnológico

- **Backend:** Node.js + Express.js  
- **Base de Datos:** PostgreSQL + Sequelize ORM  
- **Autenticación:** JWT (jsonwebtoken)  
- **Documentación:** Swagger UI + swagger-jsdoc  
- **Frontend:** HTML5, CSS3, JavaScript (vanilla)  
- **Seguridad:** bcryptjs para hashing de contraseñas  

---

## 🏗️ Arquitectura y Estructura

**Patrones:**  
- **MVC** (Model-View-Controller)  
- **Middleware Pattern** para autenticación JWT  
- **Repository pattern** a través de Sequelize  
- Configuración por **variables de entorno**  
- **Error Handling** uniforme

**Estructura de directorios:**
```
src/
├── controllers/     # Lógica de aplicación
│   ├── authController.js
│   └── bookController.js
├── models/          # Modelos de datos (Sequelize)
│   ├── User.js
│   └── Book.js
├── routes/          # Definición de endpoints
│   ├── authRoutes.js
│   └── bookRoutes.js
├── middleware/      # Middlewares
│   └── auth.js
├── config/          # Configuración
│   └── database.js
└── app.js           # Entrada principal (Express)
public/
├── index.html       # Interfaz web para pruebas
└── (assets CSS/JS integrados)
```

---

## 🛠️ Instalación y Configuración

### 📋 Prerrequisitos
- **Node.js** (v16 o superior)
- **PostgreSQL** instalado y en ejecución
- **npm** o **yarn**

### 1) Clonar el repositorio
```bash
git clone git remote add origin https://github.com/danielorc27/biblioteca.git
cd biblioteca
```

### 2) Instalar dependencias
```bash
npm install
# o
yarn
```

### 3) Crear la base de datos en PostgreSQL
Conectado a tu servidor Postgres, ejecuta:
```sql
CREATE DATABASE biblioteca;
```

### 4) Variables de entorno
Crea un archivo **.env** en la raíz del proyecto con contenido similar:
```env
PORT=3000
JWT_SECRET=tu_clave_secreta_jwt_muy_segura_aqui
DATABASE_URL=postgresql://usuario:password@localhost:5432/biblioteca
```

.

### 5) Ejecutar la aplicación
```bash
# Modo desarrollo (con reinicio automático, requiere nodemon)
npm run dev

# Modo producción
npm start
```

> La app expondrá la web en **http://localhost:${PORT}** (por defecto **3000**).

---

## 🔐 Autenticación (JWT)

La API usa **JWT** para proteger endpoints. Flujo típico:

1. **Registro** en `/api/auth/register`  
2. **Login** en `/api/auth/login` → recibe un **token**  
3. En cada request a endpoints protegidos, incluir:  
   ```
   Authorization: Bearer <tu_token>
   ```

**Ejemplos (cURL):**
```bash
# Registro
curl -X POST http://localhost:3000/api/auth/register   -H "Content-Type: application/json"   -d '{"username":"demo","email":"demo@acme.com","password":"Secreta123*"}'

# Login
curl -X POST http://localhost:3000/api/auth/login   -H "Content-Type: application/json"   -d '{"email":"demo@acme.com","password":"Secreta123*"}'
# → { "token": "..." }
```

---

## 📚 Endpoints de la API

### Autenticación
- `POST /api/auth/register` — Registrar nuevo usuario  
- `POST /api/auth/login` — Iniciar sesión

### Libros
- `GET /api/books` — Obtener todos los libros (**Público**)  
- `GET /api/books/:id` — Obtener un libro específico (**Público**)  
- `POST /api/books` — Crear nuevo libro (**Requiere token JWT**)  
- `PUT /api/books/:id` — Actualizar libro (**Requiere token JWT**)  
- `DELETE /api/books/:id` — Eliminar libro (**Requiere token JWT**)

**Ejemplos (cURL):**
```bash
# Listado de libros (público)
curl http://localhost:3000/api/books

# Crear libro (protegido)
curl -X POST http://localhost:3000/api/books   -H "Authorization: Bearer <TOKEN>"   -H "Content-Type: application/json"   -d '{"title":"Clean Code","author":"Robert C. Martin","year":2008}'
```

**Ejemplos de respuesta:**
```json
// 200 OK - GET /api/books
[
  { "id": 1, "title": "Clean Code", "author": "Robert C. Martin", "year": 2008 },
  { "id": 2, "title": "The Pragmatic Programmer", "author": "Andrew Hunt", "year": 1999 }
]
```

---

## 🌐 Interfaz Web Integrada

- Accede a **http://localhost:3000**  
- Permite **registrarte**, **iniciar sesión** y **gestionar libros** (listado/creación)  
- Manejo de **token** automático desde el frontend de pruebas

---

## 📘 Documentación Interactiva (Swagger)

La documentación OpenAPI/Swagger está disponible en:  
**http://localhost:3000/api-docs**

Incluye:
- Descripción de **todos los endpoints**
- **Parámetros** requeridos y opcionales
- **Ejemplos** de requests/responses
- **Esquemas** de datos
- **Try-it-out** para probar desde el navegador

---

## 🔄 Flujo de Trabajo de Desarrollo

1. Configurar **variables de entorno**
2. Ejecutar `npm run dev` para desarrollo
3. Probar endpoints con **Swagger UI** o **Thunder Client/Postman**
4. Usar la **interfaz web** para pruebas integrales
5. Verificar el manejo de **errores** y **validaciones**
6. (Opcional) Añadir **migraciones/seeders** si usas `sequelize-cli`

> **Tip (Sequelize-CLI opcional):**
> ```bash
> npx sequelize-cli init
> npx sequelize-cli model:generate --name User --attributes username:string,email:string,password:string
> npx sequelize-cli model:generate --name Book --attributes title:string,author:string,year:integer
> npx sequelize-cli db:migrate
> ```

---


---

## 🆘 FAQ / Troubleshooting

- **Error `ECONNREFUSED` o no conecta a Postgres**  
  Verifica que el servicio de PostgreSQL esté activo, credenciales correctas y `DATABASE_URL` bien formada.

- **JWT inválido o expirado**  
  Repite login para obtener un nuevo token. Revisa `JWT_SECRET` y el `expiresIn` configurado.

- **CORS al probar desde clientes externos**  
  Habilita CORS en `app.js`:
  ```js
  const cors = require('cors');
  app.use(cors());
  ```

- **Hasheo de contraseñas**  
  Asegúrate de usar `bcryptjs` con `bcrypt.hash(password, saltRounds)` en registro, y `bcrypt.compare` en login.

---

## 📦 Scripts de NPM sugeridos

En tu `package.json` agrega:
```json
{
  "scripts": {
    "dev": "nodemon src/app.js",
    "start": "node src/app.js",
    "lint": "eslint .",
    "test": "jest"
  }
}
```

---

## 📝 Licencia

Este proyecto fue desarrollado para evaluación técnica y demostración de habilidades.  
© Daniel Ortiz. Todos los derechos reservados para los fines de la evaluación.
