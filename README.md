# Parcial API Cafeterías

**Nombre y Apellido:** Jazmín Carrión  
**Materia:** Aplicaciones Híbridas  
**Docente:** [Nombre del docente]  
**Comisión:** [Tu comisión]  

## Descripción
API RESTful para gestionar cafeterías y tipos de café en Buenos Aires.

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
