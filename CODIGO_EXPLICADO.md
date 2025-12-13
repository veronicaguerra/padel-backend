# 💻 Código Explicado - padd-backend

Esta guía explica el código del proyecto línea por línea, perfecto para principiantes que quieren entender cómo funciona todo.

## 📖 Tabla de Contenidos

1. [Visión General](#visión-general)
2. [src/index.js - Archivo Principal](#srcindexjs---archivo-principal)
3. [src/config/supabase.js - Configuración de DB](#srcconfigsupabasejs---configuración-de-db)
4. [Conceptos Clave Explicados](#conceptos-clave-explicados)
5. [Patrones Comunes](#patrones-comunes)

---

## Visión General

El proyecto tiene 2 archivos principales con código:

| Archivo | Líneas | Propósito |
|---------|--------|-----------|
| `src/index.js` | 304 | Servidor Express + Todas las rutas |
| `src/config/supabase.js` | 45 | Configuración de conexión a Supabase |

**Total de código activo**: ~350 líneas (muy manejable para principiantes)

---

## src/index.js - Archivo Principal

Este es el corazón del proyecto. Vamos línea por línea.

### Sección 1: Comentarios de Documentación (Líneas 1-11)

```javascript
/**
 * PADD BACKEND - REST API SERVER
 *
 * This is the main entry point for the backend API server.
 * It provides CRUD operations for managing user data (usuarios) using Supabase as the database.
 *
 * Tech Stack:
 * - Express.js: Web framework for handling HTTP requests
 * - Supabase: Backend-as-a-service providing PostgreSQL database
 * - CORS: Enables cross-origin requests from frontend applications
 */
```

**Qué hace**: Documenta el propósito del archivo.

**Para principiantes**:
- Los comentarios con `/** ... */` son especiales (JSDoc)
- Explican de qué trata el archivo completo
- No afectan la ejecución, solo son documentación

---

### Sección 2: Importaciones (Líneas 13-19)

```javascript
// Import required dependencies
import express from "express";
import cors from "cors";
// NOTE: Prisma ORM is commented out - project currently uses Supabase instead
// import { PrismaClient } from "@prisma/client";
// import { createClient } from '@supabase/supabase-js'
import supabase from './config/supabase.js';
```

**Qué hace**: Importa las librerías necesarias.

**Línea por línea**:

#### `import express from "express";`

- **Qué es**: Framework web para crear servidores HTTP
- **Analogía**: Como tener un recepcionista que organiza todas las peticiones
- **Sin esto**: Tendrías que manejar HTTP manualmente (muy complejo)

#### `import cors from "cors";`

- **Qué es**: Middleware para permitir peticiones cross-origin
- **Por qué**: Por defecto, navegadores bloquean peticiones de otros dominios
- **Ejemplo**: Tu API en `localhost:3001` + Frontend en `localhost:3000` = CORS necesario

#### `import supabase from './config/supabase.js';`

- **Qué es**: Cliente configurado de Supabase (base de datos)
- **Dónde está**: En el archivo `src/config/supabase.js`
- **Nota**: El `.js` es necesario con ES Modules

**Líneas comentadas**:
```javascript
// import { PrismaClient } from "@prisma/client";
```
- Estas son importaciones viejas que ya no se usan
- El proyecto empezó con Prisma pero cambió a Supabase
- Se dejaron comentadas por referencia histórica

---

### Sección 3: Inicialización de Express (Líneas 21-25)

```javascript
// Initialize Express application
const app = express();

// NOTE: Prisma client initialization is commented out - using Supabase
// const prisma = new PrismaClient();
```

**Qué hace**: Crea la aplicación Express.

#### `const app = express();`

- **Qué es**: Crea una instancia de la aplicación Express
- **Tipo**: `app` es un objeto con métodos como `.get()`, `.post()`, etc.
- **Analogía**: Como encender el servidor (prepararlo para recibir peticiones)

**¿Por qué `const`?**
- `const` significa que no reasignaremos `app`
- No significa que `app` sea inmutable (podemos llamar `app.use()`, `app.get()`, etc.)

---

### Sección 4: Configuración de Middleware (Líneas 27-39)

```javascript
/**
 * MIDDLEWARE CONFIGURATION
 * Middleware functions are executed in the order they are defined
 */

// Parse incoming JSON request bodies
// This allows us to access req.body in our route handlers
app.use(express.json());

// Enable CORS (Cross-Origin Resource Sharing)
// This allows the API to accept requests from different domains (e.g., frontend apps)
// WARNING: Currently allows ALL origins - should be restricted in production
app.use(cors());
```

**Qué es Middleware**: Funciones que se ejecutan ANTES de tus rutas.

#### `app.use(express.json());`

**Qué hace**:
1. Intercepta todas las peticiones entrantes
2. Lee el `body` de la petición
3. Si es JSON, lo parsea (convierte de texto a objeto JavaScript)
4. Lo pone disponible en `req.body`

**Ejemplo**:

```javascript
// PETICIÓN QUE LLEGA:
POST /api/usuarios
Content-Type: application/json

{"nombre": "Ana", "email": "ana@email.com", "edad": 27}
       ↓
express.json() middleware
       ↓
req.body = {
  nombre: "Ana",
  email: "ana@email.com",
  edad: 27
}
```

**Sin este middleware**:
```javascript
console.log(req.body)  // undefined ❌
```

**Con este middleware**:
```javascript
console.log(req.body)  // { nombre: "Ana", ... } ✅
```

---

#### `app.use(cors());`

**Qué hace**: Añade headers HTTP para permitir peticiones cross-origin.

**¿Por qué es necesario?**

Por defecto, los navegadores bloquean esto:

```
Frontend en http://localhost:3000
     ↓ fetch()
Backend en http://localhost:3001
     ❌ BLOQUEADO (diferentes puertos = diferentes orígenes)
```

Con CORS habilitado:

```
Frontend en http://localhost:3000
     ↓ fetch()
Backend en http://localhost:3001
     ✅ PERMITIDO (CORS añade header: Access-Control-Allow-Origin: *)
```

**⚠️ Advertencia de Seguridad**:

```javascript
app.use(cors());  // Permite TODOS los orígenes (*)
```

En producción deberías restringir:

```javascript
app.use(cors({
  origin: 'https://tu-frontend.com'  // Solo este dominio
}));
```

---

### Sección 5: Endpoint GET /api/usuarios (Líneas 69-86)

Obtener todos los usuarios.

```javascript
app.get('/api/usuarios', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('usuarios')
      .select('*');

    if (error) throw error;

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

#### Desglose Línea por Línea:

**Línea: `app.get('/api/usuarios', async (req, res) => {`**

- `app.get(...)` - Define una ruta para peticiones **GET**
- `'/api/usuarios'` - La URL que escucha
- `async` - La función es asíncrona (puede usar `await`)
- `(req, res)` - Parámetros:
  - `req` (request) - Objeto con info de la petición
  - `res` (response) - Objeto para enviar respuesta

**Línea: `try {`**

- Inicia un bloque try-catch
- Captura errores que puedan ocurrir

**Línea: `const { data, error } = await supabase`**

- **Destructuring**: Extrae `data` y `error` de la respuesta
- `await` - Pausa hasta que Supabase responda
- Supabase **siempre** devuelve `{ data, error }`

**Línea: `.from('usuarios')`**

- Especifica la tabla a consultar
- Equivalente SQL: `FROM usuarios`

**Línea: `.select('*');`**

- Selecciona todas las columnas
- `'*'` = todas las columnas
- Equivalente SQL: `SELECT *`
- Podrías especificar: `.select('nombre, email')` para solo esas columnas

**SQL Equivalente Completo**:
```sql
SELECT * FROM usuarios;
```

**Línea: `if (error) throw error;`**

- Si Supabase devolvió un error, lanzarlo
- Esto salta al bloque `catch`

**Línea: `res.json(data);`**

- Envía `data` como respuesta JSON
- Express automáticamente:
  - Convierte el objeto a JSON string
  - Añade header: `Content-Type: application/json`
  - Envía status 200 (por defecto)

**Línea: `} catch (error) {`**

- Captura cualquier error del bloque `try`

**Línea: `res.status(500).json({ error: error.message });`**

- `.status(500)` - Establece HTTP status code a 500
- `.json({ ... })` - Envía objeto JSON con el error
- `error.message` - Solo el mensaje (no todo el objeto error)

**Flujo Completo**:

```
1. Cliente hace: GET /api/usuarios
2. Express llama a esta función
3. Se ejecuta: supabase.from('usuarios').select('*')
4. Supabase consulta PostgreSQL
5. Respuesta:
   - Si éxito: res.json(data)  →  Status 200 + [{...}, {...}]
   - Si error: res.status(500).json(...)  →  Status 500 + {error: "..."}
```

---

### Sección 6: Endpoint GET /api/usuarios/:id (Líneas 106-135)

Obtener un usuario específico por ID.

```javascript
app.get('/api/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

#### Nuevos Conceptos en Este Endpoint:

**Línea: `app.get('/api/usuarios/:id', ...)`**

- `:id` es un **parámetro de ruta**
- Coincide con cualquier valor en esa posición
- Ejemplos:
  - `GET /api/usuarios/1` → `id = "1"`
  - `GET /api/usuarios/999` → `id = "999"`
  - `GET /api/usuarios/abc` → `id = "abc"`

**Línea: `const { id } = req.params;`**

- `req.params` - Objeto con los parámetros de la URL
- Destructuring extrae `id`
- **Importante**: `id` es un **string**, no un número

**Ejemplo**:
```javascript
// URL: GET /api/usuarios/5
console.log(req.params)      // { id: "5" }
console.log(typeof req.params.id)  // "string"
```

**Línea: `.eq('id', id)`**

- `.eq()` = "equals" (igual a)
- Filtra donde `id` de la BD es igual al `id` del parámetro
- SQL equivalente: `WHERE id = ?`

**Línea: `.single()`**

- Espera **exactamente un resultado**
- Devuelve el objeto directamente (no en array)

**Diferencia**:
```javascript
// SIN .single()
{ data: [{id: 1, nombre: "Ana"}], error: null }
        ↑ array con un elemento

// CON .single()
{ data: {id: 1, nombre: "Ana"}, error: null }
        ↑ objeto directamente
```

**Línea: `if (!data) { return res.status(404)... }`**

- Si `data` es `null` → usuario no encontrado
- `.status(404)` - HTTP 404 Not Found
- `return` - Sale de la función (no ejecuta líneas siguientes)

**SQL Equivalente**:
```sql
SELECT * FROM usuarios WHERE id = 1 LIMIT 1;
```

---

### Sección 7: Endpoint POST /api/usuarios (Líneas 156-180)

Crear un nuevo usuario.

```javascript
app.post('/api/usuarios', async (req, res) => {
  try {
    const { nombre, email, edad } = req.body;

    const { data, error } = await supabase
      .from('usuarios')
      .insert([{ nombre, email, edad }])
      .select();

    if (error) throw error;

    res.status(201).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

#### Desglose:

**Línea: `app.post('/api/usuarios', ...)`**

- `.post()` - Solo responde a peticiones **POST**
- GET a esta URL no funcionará

**Línea: `const { nombre, email, edad } = req.body;`**

- Extrae datos del body de la petición
- Gracias a `express.json()` middleware, `req.body` es un objeto

**Ejemplo**:
```javascript
// Cliente envía:
POST /api/usuarios
{
  "nombre": "Ana",
  "email": "ana@email.com",
  "edad": 27
}

// En el servidor:
req.body = {
  nombre: "Ana",
  email: "ana@email.com",
  edad: 27
}

// Destructuring extrae:
nombre = "Ana"
email = "ana@email.com"
edad = 27
```

**Línea: `.insert([{ nombre, email, edad }])`**

- `.insert()` - Método de Supabase para insertar registros
- Recibe un **array** de objetos (puedes insertar varios a la vez)
- `{ nombre, email, edad }` - Shorthand de JavaScript:
  - Es igual a: `{ nombre: nombre, email: email, edad: edad }`

**Línea: `.select()`**

- Después de insertar, **devuelve** los registros creados
- Incluye el `id` auto-generado por PostgreSQL
- Sin esto, Supabase solo devuelve `{ data: null, error: null }`

**Línea: `res.status(201).json(data[0]);`**

- `201` - HTTP status "Created" (creado correctamente)
- `data[0]` - El primer (y único) elemento del array
- Enviamos el usuario creado (con su nuevo `id`)

**SQL Equivalente**:
```sql
INSERT INTO usuarios (nombre, email, edad)
VALUES ('Ana', 'ana@email.com', 27)
RETURNING *;
```

**Flujo Completo**:

```
Cliente envía:
POST /api/usuarios
{ "nombre": "Ana", "email": "ana@email.com", "edad": 27 }
    ↓
Express middleware parsea JSON
    ↓
req.body = { nombre: "Ana", email: "ana@email.com", edad: 27 }
    ↓
Supabase.insert() ejecuta SQL INSERT
    ↓
PostgreSQL inserta el registro y genera id = 5
    ↓
Supabase devuelve: { data: [{id: 5, nombre: "Ana", ...}], error: null }
    ↓
Servidor responde: 201 Created + {id: 5, nombre: "Ana", ...}
```

---

### Sección 8: Endpoint PUT /api/usuarios/:id (Líneas 209-241)

Actualizar un usuario existente.

```javascript
app.put('/api/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, edad } = req.body;

    const { data, error } = await supabase
      .from('usuarios')
      .update({ nombre, email, edad })
      .eq('id', id)
      .select();

    if (error) throw error;

    if (data.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

#### Desglose:

**Línea: `const { id } = req.params;`**

- ID del usuario a actualizar (de la URL)

**Línea: `const { nombre, email, edad } = req.body;`**

- Nuevos valores (del body de la petición)

**Línea: `.update({ nombre, email, edad })`**

- `.update()` - Método de Supabase para actualizar
- Recibe un objeto con los campos a actualizar

**Línea: `.eq('id', id)`**

- Filtra para actualizar **solo** el usuario con ese ID
- **Importante**: Sin esto actualizarías TODOS los usuarios

**Línea: `if (data.length === 0) { ... }`**

- Si `data` es un array vacío → el ID no existía
- Devuelve 404 Not Found

**SQL Equivalente**:
```sql
UPDATE usuarios
SET nombre = 'Ana Silva', email = 'ana@email.com', edad = 28
WHERE id = 1
RETURNING *;
```

**PUT vs PATCH**:

- **PUT** (implementado): Reemplaza **todo** el recurso (todos los campos)
- **PATCH** (no implementado): Actualiza **parcialmente** (solo algunos campos)

Actualmente si haces:
```javascript
PUT /api/usuarios/1
{ "email": "nuevo@email.com" }
```

Funcionará, pero es semánticamente incorrecto según REST. Debería ser PATCH para actualizaciones parciales.

---

### Sección 9: Endpoint DELETE /api/usuarios/:id (Líneas 261-285)

Eliminar un usuario.

```javascript
app.delete('/api/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('usuarios')
      .delete()
      .eq('id', id);

    if (error) throw error;

    res.json({ message: 'Usuario eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

#### Desglose:

**Línea: `app.delete(...)`**

- Define ruta para método **DELETE**

**Línea: `const { error } = await supabase`**

- Solo desestructuramos `error` (no `data`)
- No nos interesa qué se eliminó, solo si tuvo éxito

**Línea: `.delete()`**

- Método de Supabase para eliminar registros

**Línea: `.eq('id', id)`**

- Filtra para eliminar **solo** ese ID
- **MUY IMPORTANTE**: Sin esto eliminarías TODA la tabla

**⚠️ Problema de Implementación**:

Este endpoint **NO verifica** si el usuario existía:

```javascript
DELETE /api/usuarios/999999
// Respuesta: 200 OK "Usuario eliminado correctamente"
// Aunque el ID 999999 no exista
```

**Mejora recomendada**:

```javascript
// Verificar primero si existe
const { data: usuario } = await supabase
  .from('usuarios')
  .select('id')
  .eq('id', id)
  .single();

if (!usuario) {
  return res.status(404).json({ error: 'Usuario no encontrado' });
}

// Ahora sí eliminar
await supabase.from('usuarios').delete().eq('id', id);
res.json({ message: 'Usuario eliminado correctamente' });
```

**SQL Equivalente**:
```sql
DELETE FROM usuarios WHERE id = 1;
```

---

### Sección 10: Inicialización del Servidor (Líneas 296-302)

```javascript
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
```

#### Desglose:

**Línea: `const PORT = process.env.PORT || 3001;`**

- `process.env.PORT` - Variable de entorno (del archivo `.env`)
- `|| 3001` - Si no existe, usa 3001 por defecto
- Esto es el **OR operator** de JavaScript

**Cómo funciona el OR**:
```javascript
// Si process.env.PORT existe:
process.env.PORT = "3000"
PORT = "3000" || 3001  →  PORT = "3000"

// Si NO existe:
process.env.PORT = undefined
PORT = undefined || 3001  →  PORT = 3001
```

**Línea: `app.listen(PORT, () => { ... })`**

- `.listen()` - Inicia el servidor en el puerto especificado
- Primer parámetro: puerto (número)
- Segundo parámetro: callback que se ejecuta cuando el servidor arranca

**Línea: `console.log(...)`**

- Template literal (backticks `` ` ` ``)
- `${PORT}` - Interpola la variable dentro del string

**Ejemplo**:
```javascript
const PORT = 3001
console.log(`Servidor corriendo en puerto ${PORT}`)
// Output: "Servidor corriendo en puerto 3001"
```

**Qué pasa cuando ejecutas `npm start`**:

```
1. Node.js ejecuta src/index.js
2. Importa librerías (express, cors, supabase)
3. Crea app Express
4. Configura middleware
5. Define 5 rutas (GET, GET, POST, PUT, DELETE)
6. Llega a app.listen()
7. Express abre puerto 3001
8. Imprime: "Servidor corriendo en puerto 3001"
9. Queda escuchando peticiones (loop infinito)
```

---

## src/config/supabase.js - Configuración de DB

Este archivo configura la conexión a Supabase.

```javascript
import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config()

const supabaseUrl = process.env.SUPABASE_URL
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY

const supabase = createClient(supabaseUrl, supabaseAnonKey)

export default supabase
```

### Desglose Línea por Línea:

**Línea: `import { createClient } from '@supabase/supabase-js'`**

- Importa la función `createClient` del SDK de Supabase
- Esta función crea un cliente configurado para comunicarse con Supabase

**Línea: `import dotenv from 'dotenv'`**

- Importa la librería `dotenv`
- Permite leer variables del archivo `.env`

**Línea: `dotenv.config()`**

- **MUY IMPORTANTE**: Carga las variables del `.env` en `process.env`
- Sin esto, `process.env.SUPABASE_URL` sería `undefined`

**Cómo funciona**:

```
Antes de dotenv.config():
process.env.SUPABASE_URL = undefined

dotenv.config() lee el archivo .env:
SUPABASE_URL=https://abc.supabase.co
SUPABASE_ANON_KEY=eyJ...

Después de dotenv.config():
process.env.SUPABASE_URL = "https://abc.supabase.co"
process.env.SUPABASE_ANON_KEY = "eyJ..."
```

**Línea: `const supabaseUrl = process.env.SUPABASE_URL`**

- Lee la URL de Supabase de las variables de entorno

**Línea: `const supabaseAnonKey = process.env.SUPABASE_ANON_KEY`**

- Lee la clave anónima de Supabase

**Línea: `const supabase = createClient(supabaseUrl, supabaseAnonKey)`**

- Crea el cliente de Supabase configurado
- Este cliente tiene métodos como `.from()`, `.select()`, etc.

**Línea: `export default supabase`**

- Exporta el cliente para usarlo en otros archivos
- `default` permite importar sin llaves: `import supabase from ...`

---

## Conceptos Clave Explicados

### 1. Async/Await

**Sin Async/Await** (callbacks - método antiguo):

```javascript
supabase.from('usuarios').select('*').then(result => {
  if (result.error) {
    res.status(500).json({ error: result.error })
  } else {
    res.json(result.data)
  }
})
```

**Con Async/Await** (moderno y legible):

```javascript
const { data, error } = await supabase.from('usuarios').select('*')
if (error) throw error
res.json(data)
```

**Reglas**:
- Solo puedes usar `await` dentro de funciones `async`
- `await` pausa la ejecución hasta que la promesa se resuelva
- Hace que código asíncrono se vea síncrono (más fácil de leer)

---

### 2. Destructuring (Desestructuración)

**Concepto**: Extraer valores de objetos o arrays.

**Con Objetos**:

```javascript
// SIN destructuring
const data = response.data
const error = response.error

// CON destructuring
const { data, error } = response
```

**Con req.params**:

```javascript
// SIN destructuring
const id = req.params.id

// CON destructuring
const { id } = req.params
```

**Con req.body**:

```javascript
// SIN destructuring
const nombre = req.body.nombre
const email = req.body.email
const edad = req.body.edad

// CON destructuring
const { nombre, email, edad } = req.body
```

---

### 3. Arrow Functions (Funciones Flecha)

**Sintaxis tradicional**:

```javascript
app.get('/api/usuarios', function(req, res) {
  // código
})
```

**Arrow function**:

```javascript
app.get('/api/usuarios', (req, res) => {
  // código
})
```

**Ventajas**:
- Más concisa
- No cambia el contexto de `this`
- Estilo moderno

---

### 4. Template Literals

**String tradicional**:

```javascript
console.log("Servidor corriendo en puerto " + PORT)
```

**Template literal**:

```javascript
console.log(`Servidor corriendo en puerto ${PORT}`)
```

**Ventajas**:
- Más legible
- Permite multilinea
- Permite expresiones: `${1 + 1}` → `"2"`

---

### 5. Try-Catch

**Propósito**: Manejar errores sin romper el programa.

```javascript
try {
  // Código que puede fallar
  const result = await supabase.from('usuarios').select('*')
  if (result.error) throw result.error  // Lanza error manualmente
  res.json(result.data)
} catch (error) {
  // Código que se ejecuta si algo falló
  res.status(500).json({ error: error.message })
}
```

**Flujo**:

```
1. Ejecuta código en try
2a. Si todo OK → continúa normal
2b. Si error → salta inmediatamente al catch
3. catch maneja el error
```

**Sin try-catch**:

```javascript
const result = await supabase.from('usuarios').select('*')
// Si hay error aquí, el servidor crashea 💥
```

---

### 6. Métodos HTTP en Express

| Método | Express | Propósito | SQL Equivalente |
|--------|---------|-----------|-----------------|
| GET | `app.get()` | Leer datos | SELECT |
| POST | `app.post()` | Crear | INSERT |
| PUT | `app.put()` | Actualizar completo | UPDATE |
| PATCH | `app.patch()` | Actualizar parcial | UPDATE |
| DELETE | `app.delete()` | Eliminar | DELETE |

---

### 7. Objetos req y res

#### `req` (Request)

Contiene información de la petición:

| Propiedad | Qué contiene | Ejemplo |
|-----------|--------------|---------|
| `req.params` | Parámetros de URL | `{ id: "5" }` |
| `req.body` | Cuerpo de la petición | `{ nombre: "Ana" }` |
| `req.query` | Query string | `?page=2` → `{ page: "2" }` |
| `req.headers` | Headers HTTP | `{ "content-type": "application/json" }` |
| `req.method` | Método HTTP | `"GET"`, `"POST"`, etc. |
| `req.url` | URL completa | `"/api/usuarios/5"` |

#### `res` (Response)

Métodos para enviar respuesta:

| Método | Qué hace | Ejemplo |
|--------|----------|---------|
| `res.json(data)` | Envía JSON | `res.json({ id: 1 })` |
| `res.status(code)` | Establece status code | `res.status(404)` |
| `res.send(data)` | Envía respuesta | `res.send("Hola")` |
| `res.sendStatus(code)` | Envía solo status | `res.sendStatus(200)` |

**Encadenamiento**:

```javascript
res.status(201).json({ id: 1, nombre: "Ana" })
     ↓          ↓
  Status 201   Body JSON
```

---

## Patrones Comunes

### Patrón 1: Endpoint Básico

```javascript
app.METHOD('/ruta', async (req, res) => {
  try {
    // 1. Extraer datos de req
    // 2. Consultar base de datos
    // 3. Enviar respuesta
  } catch (error) {
    // Manejar error
    res.status(500).json({ error: error.message })
  }
})
```

### Patrón 2: Consulta a Supabase

```javascript
const { data, error } = await supabase
  .from('tabla')
  .operacion()
  .filtros()
```

Operaciones:
- `.select('*')` - Leer
- `.insert([{...}])` - Crear
- `.update({...})` - Actualizar
- `.delete()` - Eliminar

Filtros:
- `.eq('campo', valor)` - Igual a
- `.gt('campo', valor)` - Mayor que
- `.lt('campo', valor)` - Menor que
- `.like('campo', '%texto%')` - Contiene texto

### Patrón 3: Validación de Error

```javascript
if (error) throw error

// o

if (error) {
  return res.status(500).json({ error: error.message })
}
```

### Patrón 4: Verificar Existencia

```javascript
if (!data || data.length === 0) {
  return res.status(404).json({ error: 'No encontrado' })
}
```

---

## 💡 Resumen

### Flujo General de un Endpoint:

```
1. Cliente hace petición HTTP
   ↓
2. Express recibe en el puerto 3001
   ↓
3. Middlewares procesan (cors, express.json)
   ↓
4. Express busca ruta que coincida
   ↓
5. Ejecuta la función del endpoint
   ↓
6. Función extrae datos de req (params, body)
   ↓
7. Consulta Supabase (await)
   ↓
8. Supabase ejecuta SQL en PostgreSQL
   ↓
9. Respuesta de BD llega al código
   ↓
10. Código valida y procesa
    ↓
11. res.json() envía respuesta al cliente
```

### Estructura de Cada Endpoint:

```javascript
app.MÉTODO('/ruta/:param', async (req, res) => {
  try {
    // 1. Extraer datos
    const { param } = req.params
    const { campo } = req.body

    // 2. Consultar BD
    const { data, error } = await supabase...

    // 3. Validar
    if (error) throw error
    if (!data) return res.status(404)...

    // 4. Responder
    res.json(data)

  } catch (error) {
    // 5. Manejar error
    res.status(500).json({ error: error.message })
  }
})
```

---

## 📚 Siguientes Pasos

Ahora que entiendes el código:

1. **[Tareas Comunes](TAREAS_COMUNES.md)** - Aprende a modificar y extender el proyecto
2. **[Solución de Problemas](SOLUCION_PROBLEMAS.md)** - Debuggea errores comunes

---

**¿Listo para modificar el código? → [TAREAS_COMUNES.md](TAREAS_COMUNES.md)**
