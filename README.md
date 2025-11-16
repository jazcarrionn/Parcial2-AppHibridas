ORBY — Proyecto Fullstack MERN

Segundo Parcial — Aplicaciones Híbridas

Desarrollado por: Ana Delfina Iribarren & Jazmín Carrión
Año: 2025

⸻

Descripción del Proyecto:

Orby es una aplicación FullStack desarrollada con MERN (MongoDB, Express, React y Node.js) cuyo objetivo es conectar clientes con prestadores de servicios de manera simple, rápida y confiable.

El sistema permite:
	•	Registro y login seguro con JWT
	•	Gestión de usuarios (cliente y profesional)
	•	Publicación de servicios (solo profesionales)
	•	Contratación y cancelación de servicios (solo clientes)
	•	Visualización dinámica de servicios disponibles
	•	Perfil con servicios publicados o contratados
	•	Validaciones en Backend y Frontend

⸻

Tecnologías Utilizadas:

Frontend:
✔ React.js
✔ React Router
✔ Context API
✔ Hooks (useState, useEffect, useContext, etc.)
✔ Axios
✔ CSS modularizado

Backend:
✔ Node.js
✔ Express.js
✔ MongoDB + Mongoose
✔ JWT Authentication
✔ Middlewares
✔ Routers + Controllers
✔ Validaciones

⸻

Estructura del Proyecto:

/backend
  ├── controllers/
  ├── models/
  ├── middlewares/
  ├── routes/
  ├── services/
  ├── server.js
  ├── .env

/frontend
  ├── src/
      ├── pages/
      ├── hooks/
      ├── api/
      ├── context/
      ├── styles.css
  ├── .env


⸻

Autenticación JWT:

El sistema implementa:
	•	Registro con contraseña hasheada con bcrypt
	•	Login con validación contra la DB
	•	Generación de JWT
	•	Persistencia del token en localStorage
	•	Interceptor Axios que añade automáticamente:

Authorization: Bearer <token> en cada request segura.

⸻

🗄 Base de Datos:

La base está modelada en MongoDB con las siguientes entidades:

Usuario
	•	nombre
	•	email
	•	password (hasheada)
	•	teléfono
	•	rol (cliente | profesional)
	•	serviciosContratados (array de IDs)

Servicio
	•	nombre
	•	categoría
	•	descripción
	•	precioPromedio
	•	userId (dueño del servicio)

⸻

Endpoints Principales:

Auth:
Método	Endpoint	Descripción
POST	/auth/register	Registro de usuario
POST	/auth/login	Login con JWT

Usuarios:
Método	Endpoint	Descripción
GET	/usuarios/:id	Obtiene un usuario con sus servicios contratados (populate)
POST	/usuarios/:id/contratar/:servicioId	Contrata un servicio
DELETE	/usuarios/:id/contratar/:servicioId	Cancela servicio contratado

Servicios:
Método	Endpoint	Descripción
GET	/servicios	Lista todos los servicios
GET	/servicios?userId=:id	Lista servicios publicados por un profesional
POST	/servicios	Publica un nuevo servicio
PUT	/servicios/:id	Editar servicio
DELETE	/servicios/:id	Eliminar servicio


⸻

Frontend: Funcionalidades

✔ Página de Login y Registro

Con validaciones:
	•	Email correcto
	•	Contraseña mínima 6 caracteres
	•	Campos obligatorios completos

✔ Página Servicios
	•	Lista todos los servicios disponibles
	•	Detecta si un servicio está contratado → muestra botón Cancelar
	•	Botón Contratar visible solo para clientes
	•	Si no hay sesión → podría activarse una modal (opcional)

✔ Página Perfil
	•	Cliente:
→ Visualiza servicios contratados con diseño moderno
	•	Profesional:
→ CRUD completo de servicios publicados

✔ Manejo de estado
	•	React Context API para sesión
	•	useState y useEffect en todas las vistas

⸻

Cómo levantar el proyecto:

🔹 Backend
	1.	Abrir consola en /backend
	2.	Instalar dependencias:

npm install

	3.	Crear archivo .env con:

URI_DB=mongodb://localhost:27017/orby_db
JWT_SECRET=loquequierasaca
PORT=3000

	4.	Iniciar servidor:

npm start

El backend correrá en: http://localhost:3000

⸻

🔹Frontend
	1.	Abrir consola en /frontend
	2.	Instalar dependencias:

npm install

	3.	Crear .env en frontend:

VITE_API_URL=http://localhost:3000

	4.	Iniciar:

npm run dev

Frontend disponible en: http://localhost:5173

⸻

Validaciones implementadas:

Frontend
	•	Prevent default en formularios
	•	Campos requeridos con mensajes
	•	Email válido
	•	Inputs numéricos para precios
	•	Bloqueo de contratar/publicar si no hay sesión (opcional modal)

Backend
	•	Validación de campos obligatorios
	•	Verificación de roles (cliente/profesional)
	•	Comprobación de existencia de servicio antes de contratar
	•	Evita contratar dos veces el mismo servicio
	•	Manejo de errores y estados HTTP correctos
