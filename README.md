# Parcial API Cafeterías

Nombre y Apellido: Jazmin Carrión y Ana Delfina Iribarren  
Materia: Aplicaciones Híbridas  
Docente: Jonathan Emanuel Cruz  
Comisión: DWM4AP

## Descripción
API RESTful para gestionar cafeterías, tipos de café y usuarios en Buenos Aires.

## Cómo correr el proyecto
1. Instalar dependencias: `npm install`  
2. Configurar `.env` con la URI de MongoDB y el puerto  
3. Correr el servidor: `npm start`  
4. Abrir en navegador: `http://localhost:3000`

## Endpoints

### Cafeterías
- `GET /cafeterias` → Listar todas
- `GET /cafeterias/:id` → Obtener por ID
- `POST /cafeterias` → Crear
- `PUT /cafeterias/:id` → Actualizar
- `DELETE /cafeterias/:id` → Eliminar
- `GET /cafeterias?barrio=<barrio>&nombre=<nombre>` → Filtrar/buscar

### Tipos de café
- `GET /tipos-cafe` → Listar todas
- `GET /tipos-cafe/:id` → Obtener por ID
- `POST /tipos-cafe` → Crear
- `PUT /tipos-cafe/:id` → Actualizar
- `DELETE /tipos-cafe/:id` → Eliminar
- `GET /tipos-cafe?origen=<origen>&nombre=<nombre>` → Filtrar/buscar

### Usuarios
- `GET /usuarios` → Listar todos
- `GET /usuarios/:id` → Obtener por ID
- `POST /usuarios` → Crear nuevo usuario
- `PUT /usuarios/:id` → Actualizar usuario
- `DELETE /usuarios/:id` → Eliminar usuario
- `GET /usuarios?nombre=<nombre>&email=<email>` → Filtrar/buscar
