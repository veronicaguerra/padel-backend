# 🏗️ Arquitectura del Proyecto - padd-backend

Esta guía explica cómo está organizado el proyecto y cómo funcionan todas las partes juntas.

## 📖 Tabla de Contenidos

1. [Visión General](#visión-general)
2. [Estructura de Carpetas](#estructura-de-carpetas)
3. [Flujo de una Petición](#flujo-de-una-petición)
4. [Componentes Principales](#componentes-principales)
5. [Diagramas Visuales](#diagramas-visuales)
6. [Arquitectura de Datos](#arquitectura-de-datos)

---

## Visión General

Este proyecto sigue una arquitectura **Cliente-Servidor** con patrón **MVC simplificado**:

```
┌─────────────┐      HTTP/JSON      ┌──────────────┐      SQL      ┌─────────────┐
│   CLIENTE   │ ←─────────────────→ │   SERVIDOR   │ ←───────────→ │ BASE DATOS  │
│ (Postman,   │                     │  (Express.js │               │ (Supabase)  │
│  Browser,   │                     │   + Node.js) │               │             │
│  App móvil) │                     │              │               │             │
└─────────────┘                     └──────────────┘               └─────────────┘
```

### Conceptos Clave:

- **Stateless**: El servidor no guarda información entre peticiones
- **RESTful**: Usa convenciones REST (GET, POST, PUT, DELETE)
- **JSON**: Formato para intercambiar datos
- **Asíncrono**: Usa async/await para operaciones de base de datos

---

## Estructura de Carpetas

```
padd-backend/
│
├── 📄 .env                          # Variables de entorno (SECRETO)
├── 📄 .gitignore                    # Archivos que Git debe ignorar
├── 📄 package.json                  # Configuración del proyecto + dependencias
├── 📄 package-lock.json             # Versiones exactas de dependencias
├── 📄 README.md                     # Documentación básica
├── 📄 tsconfig.json                 # Configuración TypeScript (no usado)
│
├── 📁 node_modules/                 # Dependencias instaladas (NO EDITAR)
│   └── ... 130 paquetes
│
├── 📁 prisma/                       # ORM Prisma (NO USADO actualmente)
│   └── 📄 schema.prisma             # Schema de Prisma (desactualizado)
│
└── 📁 src/                          # CÓDIGO FUENTE (aquí trabajas)
    │
    ├── 📄 index.js                  # ⭐ ARCHIVO PRINCIPAL (304 líneas)
    │                                # - Configuración de Express
    │                                # - Todas las rutas/endpoints
    │                                # - Lógica de negocio
    │                                # - Inicio del servidor
    │
    └── 📁 config/                   # Configuraciones
        │
        ├── 📄 supabase.js           # ⭐ Cliente de Supabase
        │                            # - Conexión a la base de datos
        │                            # - Exporta el cliente configurado
        │
        └── 📄 db.js                 # (Vacío, no se usa)
```

---

## Componentes Principales

### 1. **`package.json`** - El Corazón del Proyecto

Este archivo define:

```json
{
  "name": "notes-app-server",
  "version": "1.0.0",
  "type": "module",              // ← Habilita ES Modules (import/export)
  "scripts": {
    "start": "node src/index.js",    // ← Modo producción
    "dev": "nodemon src/index.js"    // ← Modo desarrollo (auto-reload)
  },
  "dependencies": {              // ← Librerías necesarias para producción
    "express": "^4.18.2",
    "@supabase/supabase-js": "^2.53.0",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {           // ← Solo para desarrollo
    "nodemon": "^3.0.1"
  }
}
```

**¿Qué significa cada dependencia?**

| Dependencia | Propósito | ¿Cuándo se usa? |
|-------------|-----------|-----------------|
| `express` | Framework web | En cada petición HTTP |
| `@supabase/supabase-js` | Cliente de Supabase | Al leer/escribir en BD |
| `cors` | Permitir peticiones cross-origin | En cada petición |
| `dotenv` | Cargar variables de entorno | Al iniciar el servidor |
| `nodemon` | Auto-reiniciar en cambios | Solo en desarrollo |

---

### 2. **`.env`** - Variables de Entorno

Contiene configuración sensible que **NUNCA** debe subirse a GitHub:

```env
PORT=3001                        # Puerto del servidor
NODE_ENV=development             # Entorno (development/production)
SUPABASE_URL=https://...         # URL de tu proyecto Supabase
SUPABASE_ANON_KEY=eyJ...         # Clave pública de Supabase
DATABASE_URL=postgresql://...    # (Opcional, no usado actualmente)
```

**¿Por qué usar variables de entorno?**

✅ Seguridad: Claves secretas fuera del código
✅ Flexibilidad: Diferentes configuraciones por entorno
✅ Despliegue: Fácil cambiar configuración en producción

---

### 3. **`src/config/supabase.js`** - Conexión a la Base de Datos

Este archivo crea y exporta el cliente de Supabase:

```javascript
// Importar librerías necesarias
import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

// Cargar variables de entorno desde .env
dotenv.config()

// Obtener credenciales del .env
const supabaseUrl = process.env.SUPABASE_URL
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY

// Crear cliente configurado
const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Exportar para usar en otros archivos
export default supabase
```

**Flujo de Configuración:**

```
1. dotenv.config()
   ↓
2. Lee el archivo .env
   ↓
3. Carga variables en process.env
   ↓
4. createClient() crea conexión
   ↓
5. Exporta cliente configurado
   ↓
6. Otros archivos pueden importarlo
```

---

### 4. **`src/index.js`** - El Cerebro del Servidor

Este es el archivo más importante. Contiene:

#### A) **Importaciones** (líneas 1-10)

```javascript
import express from 'express'          // Framework web
import cors from 'cors'                 // Manejo de CORS
import supabase from './config/supabase.js'  // Cliente de BD
```

#### B) **Configuración de Express** (líneas 15-30)

```javascript
const app = express()                   // Crear aplicación Express
const PORT = process.env.PORT || 3001   // Puerto del servidor

// Middlewares
app.use(cors())                         // Permitir cross-origin
app.use(express.json())                 // Parsear JSON en body
```

**¿Qué es un middleware?**

Un middleware es una función que procesa la petición **antes** de que llegue a tu código:

```
Petición HTTP
    ↓
cors() middleware        → Añade headers CORS
    ↓
express.json() middleware → Convierte body a JSON
    ↓
Tu código del endpoint   → Procesa la petición
```

#### C) **Rutas/Endpoints** (líneas 35-250)

Define 5 endpoints para CRUD de usuarios:

```javascript
// GET: Obtener todos los usuarios
app.get('/api/usuarios', async (req, res) => { ... })

// GET: Obtener un usuario por ID
app.get('/api/usuarios/:id', async (req, res) => { ... })

// POST: Crear un nuevo usuario
app.post('/api/usuarios', async (req, res) => { ... })

// PUT: Actualizar un usuario existente
app.put('/api/usuarios/:id', async (req, res) => { ... })

// DELETE: Eliminar un usuario
app.delete('/api/usuarios/:id', async (req, res) => { ... })
```

#### D) **Inicio del Servidor** (líneas 255-304)

```javascript
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
```

---

## Flujo de una Petición

Veamos qué sucede cuando haces una petición paso a paso:

### Ejemplo: GET /api/usuarios

```
┌─────────────────────────────────────────────────────────────────┐
│ 1. CLIENTE                                                      │
│    curl http://localhost:3001/api/usuarios                      │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 2. SISTEMA OPERATIVO                                            │
│    - Envía petición HTTP al puerto 3001                         │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 3. NODE.JS + EXPRESS                                            │
│    - Recibe la petición                                         │
│    - Parsea headers, URL, método                                │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 4. MIDDLEWARE: cors()                                           │
│    - Añade headers:                                             │
│      Access-Control-Allow-Origin: *                             │
│      Access-Control-Allow-Methods: GET, POST, PUT, DELETE       │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 5. MIDDLEWARE: express.json()                                   │
│    - Parsea el body (si existe)                                 │
│    - Lo convierte a objeto JavaScript                           │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 6. ROUTER DE EXPRESS                                            │
│    - Busca ruta que coincida: GET /api/usuarios                 │
│    - Encuentra: app.get('/api/usuarios', ...)                   │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 7. HANDLER DEL ENDPOINT (TU CÓDIGO)                             │
│                                                                 │
│    app.get('/api/usuarios', async (req, res) => {               │
│      try {                                                      │
│        // Llama a Supabase                                      │
│        const { data, error } = await supabase                   │
│          .from('usuarios')                                      │
│          .select('*')                                           │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 8. SUPABASE CLIENT                                              │
│    - Construye query SQL: SELECT * FROM usuarios;               │
│    - Envía petición HTTPS a Supabase Cloud                      │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 9. SUPABASE CLOUD (PostgreSQL)                                  │
│    - Ejecuta query en la base de datos                          │
│    - Devuelve resultados                                        │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 10. SUPABASE CLIENT                                             │
│     - Recibe respuesta                                          │
│     - Devuelve { data: [...], error: null }                     │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 11. HANDLER DEL ENDPOINT (continuación)                         │
│                                                                 │
│        if (error) throw error                                   │
│        res.json(data)  // ← Envía respuesta al cliente          │
│      } catch (error) {                                          │
│        res.status(500).json({ error: error.message })           │
│      }                                                          │
│    })                                                           │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 12. EXPRESS                                                     │
│     - Serializa el objeto a JSON string                         │
│     - Añade headers: Content-Type: application/json             │
│     - Envía respuesta HTTP                                      │
└────────────────────────────┬────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────────┐
│ 13. CLIENTE                                                     │
│     - Recibe respuesta:                                         │
│     [                                                           │
│       {                                                         │
│         "id": 1,                                                │
│         "nombre": "Ana Silva",                                  │
│         "email": "ana@email.com",                               │
│         "edad": 27                                              │
│       }                                                         │
│     ]                                                           │
└─────────────────────────────────────────────────────────────────┘
```

**Tiempo total:** ~50-200ms (dependiendo de la latencia de red)

---

## Diagramas Visuales

### Arquitectura de 3 Capas

```
┌───────────────────────────────────────────────────────────────┐
│                     CAPA DE PRESENTACIÓN                      │
│                                                               │
│  • Cliente HTTP (Postman, navegador, app móvil)               │
│  • Envía peticiones HTTP                                      │
│  • Recibe respuestas JSON                                     │
└───────────────────────────┬───────────────────────────────────┘
                            │
                            │ HTTP/JSON
                            │
┌───────────────────────────▼───────────────────────────────────┐
│                      CAPA DE LÓGICA                           │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐     │
│  │         src/index.js (Express Server)               │     │
│  │                                                     │     │
│  │  • Routing (GET, POST, PUT, DELETE)                 │     │
│  │  • Validación básica                                │     │
│  │  • Manejo de errores                                │     │
│  │  • Middleware (CORS, JSON parser)                   │     │
│  └─────────────────────────────────────────────────────┘     │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐     │
│  │      src/config/supabase.js (DB Client)             │     │
│  │                                                     │     │
│  │  • Configuración de conexión                        │     │
│  │  • Cliente de Supabase                              │     │
│  └─────────────────────────────────────────────────────┘     │
└───────────────────────────┬───────────────────────────────────┘
                            │
                            │ Supabase SDK
                            │
┌───────────────────────────▼───────────────────────────────────┐
│                      CAPA DE DATOS                            │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐     │
│  │           Supabase (PostgreSQL)                     │     │
│  │                                                     │     │
│  │  Tabla: usuarios                                    │     │
│  │  ┌────┬─────────┬────────────────────┬──────┐       │     │
│  │  │ id │ nombre  │ email              │ edad │       │     │
│  │  ├────┼─────────┼────────────────────┼──────┤       │     │
│  │  │ 1  │ Ana     │ ana@email.com      │ 27   │       │     │
│  │  │ 2  │ Carlos  │ carlos@email.com   │ 32   │       │     │
│  │  └────┴─────────┴────────────────────┴──────┘       │     │
│  └─────────────────────────────────────────────────────┘     │
└───────────────────────────────────────────────────────────────┘
```

---

### Flujo de Datos (Data Flow)

#### Lectura (GET)

```
Cliente
  │
  │ GET /api/usuarios
  ▼
Express Router ──────► app.get('/api/usuarios', ...)
  │
  │ supabase.from('usuarios').select('*')
  ▼
Supabase SDK ────────► Construye SQL: SELECT * FROM usuarios
  │
  │ HTTPS Request
  ▼
Supabase Cloud ──────► PostgreSQL ejecuta query
  │
  │ Rows de la tabla
  ▼
Supabase SDK ────────► { data: [...], error: null }
  │
  │ return data
  ▼
Express Router ──────► res.json(data)
  │
  │ HTTP Response
  ▼
Cliente ──────────────► Recibe array de usuarios
```

#### Escritura (POST)

```
Cliente
  │
  │ POST /api/usuarios
  │ Body: { nombre, email, edad }
  ▼
Express Router ──────► app.post('/api/usuarios', ...)
  │
  │ const { nombre, email, edad } = req.body
  ▼
Validación ──────────► (Actualmente básica, solo extrae datos)
  │
  │ supabase.from('usuarios').insert([{...}])
  ▼
Supabase SDK ────────► SQL: INSERT INTO usuarios VALUES (...)
  │
  │ HTTPS Request
  ▼
Supabase Cloud ──────► PostgreSQL inserta registro
  │
  │ Nuevo registro creado
  ▼
Supabase SDK ────────► { data: [{id:1, ...}], error: null }
  │
  │ return data[0]
  ▼
Express Router ──────► res.status(201).json(data[0])
  │
  │ HTTP 201 Created
  ▼
Cliente ──────────────► Recibe usuario creado
```

---

## Arquitectura de Datos

### Esquema de Base de Datos

```sql
-- Tabla: usuarios
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,           -- Auto-incrementa, clave primaria
  nombre TEXT NOT NULL,             -- Nombre del usuario
  email TEXT NOT NULL,              -- Email del usuario
  edad INTEGER NOT NULL             -- Edad en años
);

-- Índices (Supabase crea automáticamente en PRIMARY KEY)
CREATE INDEX usuarios_pkey ON usuarios(id);
```

### Modelo de Datos

```javascript
// Estructura de un objeto "usuario" en JavaScript
{
  id: Number,        // Generado automáticamente por PostgreSQL
  nombre: String,    // Ej: "Ana Silva"
  email: String,     // Ej: "ana@email.com"
  edad: Number       // Ej: 27
}
```

### Relaciones

Actualmente **no hay relaciones** (tablas relacionadas). Es una tabla simple y aislada.

**Posibles extensiones futuras:**

```
usuarios (1) ──── (n) posts
  Un usuario puede tener muchos posts

usuarios (1) ──── (n) comentarios
  Un usuario puede hacer muchos comentarios

usuarios (n) ──── (n) roles
  Un usuario puede tener múltiples roles
```

---

## Patrones de Diseño Utilizados

### 1. **MVC Simplificado**

Aunque no está estrictamente separado, sigue principios MVC:

- **Model**: Interacción con Supabase (capa de datos)
- **View**: Respuestas JSON (representación de datos)
- **Controller**: Funciones de ruta en index.js (lógica de control)

### 2. **Middleware Pattern**

Express usa middleware en cadena:

```javascript
app.use(cors())          // Middleware 1
app.use(express.json())  // Middleware 2
app.get('/ruta', ...)    // Endpoint final
```

### 3. **Async/Await Pattern**

Para operaciones asíncronas:

```javascript
async function obtenerUsuarios() {
  const { data, error } = await supabase.from('usuarios').select('*')
  // 'await' pausa la ejecución hasta que Supabase responda
  return data
}
```

### 4. **Configuration as Code**

Variables de entorno en `.env`:

```
Código ──► process.env.PORT ──► .env ──► PORT=3001
```

---

## Escalabilidad y Mejoras Futuras

### Limitaciones Actuales

1. ❌ No hay validación de entrada
2. ❌ No hay autenticación/autorización
3. ❌ No hay logging estructurado
4. ❌ No hay rate limiting
5. ❌ No hay tests automatizados
6. ❌ CORS permite todos los orígenes (inseguro)
7. ❌ No hay paginación para grandes datasets

### Cómo Escalar Este Proyecto

```
FASE 1 (Actual)
padd-backend simple
  ↓
FASE 2: Agregar validación
+ express-validator o Joi
  ↓
FASE 3: Agregar autenticación
+ JWT o Supabase Auth
  ↓
FASE 4: Separar en capas
/routes, /controllers, /services, /models
  ↓
FASE 5: Agregar más entidades
usuarios, posts, comentarios, likes
  ↓
FASE 6: Microservicios
Separar en múltiples servicios especializados
```

---

## 📚 Siguientes Pasos

Ahora que entiendes la arquitectura:

1. **[API Referencia](API_REFERENCIA.md)** - Documentación detallada de cada endpoint
2. **[Código Explicado](CODIGO_EXPLICADO.md)** - Walkthrough línea por línea del código
3. **[Tareas Comunes](TAREAS_COMUNES.md)** - Guías prácticas para modificar el proyecto

---

## 💡 Resumen Ejecutivo

### Lo que aprendiste:

✅ La estructura de carpetas del proyecto
✅ Qué hace cada archivo
✅ Cómo fluye una petición HTTP a través del sistema
✅ Cómo se conectan todas las partes (Express, Supabase, Node.js)
✅ Los patrones de diseño utilizados
✅ Cómo está organizada la base de datos

### Puntos clave:

- **index.js** es el cerebro (toda la lógica)
- **supabase.js** es la conexión a datos
- **Express** maneja HTTP
- **Supabase** guarda los datos
- **Middleware** procesa peticiones en cadena
- **Async/await** para operaciones asíncronas

---

**¿Listo para ver cada endpoint en detalle? → [API_REFERENCIA.md](API_REFERENCIA.md)**
