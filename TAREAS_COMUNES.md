# ⚒️ Tareas Comunes - padd-backend

Guías prácticas paso a paso para modificar y extender el proyecto.

## 📖 Tabla de Contenidos

1. [Agregar un Nuevo Campo a Usuarios](#1-agregar-un-nuevo-campo-a-usuarios)
2. [Crear un Nuevo Endpoint](#2-crear-un-nuevo-endpoint)
3. [Agregar Validación de Datos](#3-agregar-validación-de-datos)
4. [Crear una Nueva Tabla/Entidad](#4-crear-una-nueva-tablaentidad)
5. [Agregar Paginación](#5-agregar-paginación)
6. [Implementar Búsqueda](#6-implementar-búsqueda)
7. [Agregar Autenticación Básica](#7-agregar-autenticación-básica)
8. [Mejorar el Manejo de Errores](#8-mejorar-el-manejo-de-errores)
9. [Agregar Logging](#9-agregar-logging)
10. [Configurar CORS Específico](#10-configurar-cors-específico)

---

## 1. Agregar un Nuevo Campo a Usuarios

**Objetivo**: Agregar un campo `telefono` a la tabla de usuarios.

### Paso 1: Actualizar la Base de Datos en Supabase

1. Abre tu proyecto en [Supabase](https://supabase.com)
2. Ve a **Table Editor**
3. Selecciona la tabla **usuarios**
4. Haz clic en el botón **+** (Add Column)
5. Configura:
   - **Name**: `telefono`
   - **Type**: `text`
   - **Default Value**: (dejar vacío)
   - **Is Nullable**: ✅ Marcado (permite valores null)
6. Haz clic en **Save**

**Alternativa con SQL** (ve a SQL Editor en Supabase):

```sql
ALTER TABLE usuarios
ADD COLUMN telefono TEXT;
```

### Paso 2: Actualizar el Endpoint POST

Edita [src/index.js:156-180](src/index.js#L156-L180):

```javascript
app.post('/api/usuarios', async (req, res) => {
  try {
    // Agrega 'telefono' aquí ↓
    const { nombre, email, edad, telefono } = req.body;

    const { data, error } = await supabase
      .from('usuarios')
      .insert([{ nombre, email, edad, telefono }])  // Y aquí ↓
      .select();

    if (error) throw error;

    res.status(201).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Paso 3: Actualizar el Endpoint PUT

Edita [src/index.js:209-241](src/index.js#L209-L241):

```javascript
app.put('/api/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // Agrega 'telefono' aquí ↓
    const { nombre, email, edad, telefono } = req.body;

    const { data, error } = await supabase
      .from('usuarios')
      .update({ nombre, email, edad, telefono })  // Y aquí ↓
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

### Paso 4: Probar

```bash
# Crear usuario con teléfono
curl -X POST http://localhost:3001/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Ana Silva",
    "email": "ana@email.com",
    "edad": 27,
    "telefono": "+1234567890"
  }'

# Respuesta esperada:
{
  "id": 1,
  "nombre": "Ana Silva",
  "email": "ana@email.com",
  "edad": 27,
  "telefono": "+1234567890"
}
```

✅ **¡Listo!** Ahora usuarios pueden tener teléfono.

---

## 2. Crear un Nuevo Endpoint

**Objetivo**: Crear un endpoint para contar cuántos usuarios hay.

### Paso 1: Agregar el Endpoint en index.js

Agrega este código después del último endpoint (después de la línea 285):

```javascript
/**
 * GET /api/usuarios/count
 * Contar el total de usuarios
 *
 * Response Success (200):
 * { total: 15 }
 */
app.get('/api/usuarios/count', async (req, res) => {
  try {
    // Obtener todos los usuarios
    const { data, error } = await supabase
      .from('usuarios')
      .select('id', { count: 'exact', head: true });

    if (error) throw error;

    // Contar manualmente (Supabase también tiene count)
    const total = data ? data.length : 0;

    res.json({ total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

**Alternativa más eficiente** (usando count de Supabase):

```javascript
app.get('/api/usuarios/count', async (req, res) => {
  try {
    const { count, error } = await supabase
      .from('usuarios')
      .select('*', { count: 'exact', head: true });

    if (error) throw error;

    res.json({ total: count });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Paso 2: Probar

```bash
curl http://localhost:3001/api/usuarios/count

# Respuesta:
{ "total": 5 }
```

**⚠️ Importante**: Coloca este endpoint **ANTES** de `/api/usuarios/:id`

**¿Por qué?**

```javascript
// ❌ ORDEN INCORRECTO
app.get('/api/usuarios/:id', ...)       // Coincide con /usuarios/count
app.get('/api/usuarios/count', ...)     // Nunca se alcanza

// ✅ ORDEN CORRECTO
app.get('/api/usuarios/count', ...)     // Se evalúa primero
app.get('/api/usuarios/:id', ...)       // Ahora funciona
```

---

## 3. Agregar Validación de Datos

**Objetivo**: Validar que los datos sean correctos antes de guardarlos.

### Opción A: Validación Manual

Actualiza el endpoint POST:

```javascript
app.post('/api/usuarios', async (req, res) => {
  try {
    const { nombre, email, edad } = req.body;

    // VALIDACIONES
    // 1. Verificar que todos los campos existan
    if (!nombre || !email || !edad) {
      return res.status(400).json({
        error: 'Todos los campos son requeridos: nombre, email, edad'
      });
    }

    // 2. Validar tipo de edad
    if (typeof edad !== 'number' || edad < 0) {
      return res.status(400).json({
        error: 'Edad debe ser un número positivo'
      });
    }

    // 3. Validar formato de email (regex básico)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Email no válido'
      });
    }

    // 4. Validar longitud de nombre
    if (nombre.length < 2 || nombre.length > 100) {
      return res.status(400).json({
        error: 'Nombre debe tener entre 2 y 100 caracteres'
      });
    }

    // Si todas las validaciones pasan, insertar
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

### Opción B: Usar express-validator (Recomendado)

**Paso 1**: Instalar la librería

```bash
npm install express-validator
```

**Paso 2**: Importar en index.js

```javascript
import { body, validationResult } from 'express-validator';
```

**Paso 3**: Crear validadores

```javascript
// Array de validadores para usuarios
const validarUsuario = [
  body('nombre')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Nombre debe tener entre 2 y 100 caracteres'),

  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email no válido'),

  body('edad')
    .isInt({ min: 0, max: 150 })
    .withMessage('Edad debe ser un número entre 0 y 150')
];
```

**Paso 4**: Aplicar validadores al endpoint

```javascript
app.post('/api/usuarios', validarUsuario, async (req, res) => {
  try {
    // Verificar si hay errores de validación
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Validación pasó, continuar normal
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

**Paso 5**: Probar

```bash
# Petición con datos inválidos
curl -X POST http://localhost:3001/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "A",
    "email": "no-es-email",
    "edad": -5
  }'

# Respuesta:
{
  "errors": [
    {
      "msg": "Nombre debe tener entre 2 y 100 caracteres",
      "param": "nombre",
      "location": "body"
    },
    {
      "msg": "Email no válido",
      "param": "email",
      "location": "body"
    },
    {
      "msg": "Edad debe ser un número entre 0 y 150",
      "param": "edad",
      "location": "body"
    }
  ]
}
```

---

## 4. Crear una Nueva Tabla/Entidad

**Objetivo**: Agregar una tabla `posts` relacionada con usuarios.

### Paso 1: Crear Tabla en Supabase

Ve a **Table Editor** → **New Table**:

- **Name**: `posts`
- **Columns**:

| Nombre | Tipo | Configuración |
|--------|------|---------------|
| `id` | `int8` | ✅ Is Identity, ✅ Primary Key |
| `titulo` | `text` | - |
| `contenido` | `text` | - |
| `usuario_id` | `int8` | ✅ Foreign Key → usuarios.id |
| `created_at` | `timestamp` | Default: `now()` |

**Con SQL**:

```sql
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  titulo TEXT NOT NULL,
  contenido TEXT NOT NULL,
  usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Paso 2: Crear Endpoints para Posts

Agrega en [index.js](src/index.js):

```javascript
/**
 * ========================================
 * API ROUTES - POSTS
 * ========================================
 */

// GET: Todos los posts
app.get('/api/posts', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('posts')
      .select(`
        *,
        usuarios (nombre, email)
      `);

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET: Posts de un usuario específico
app.get('/api/usuarios/:id/posts', async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('usuario_id', id);

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST: Crear un post
app.post('/api/posts', async (req, res) => {
  try {
    const { titulo, contenido, usuario_id } = req.body;

    // Validación básica
    if (!titulo || !contenido || !usuario_id) {
      return res.status(400).json({
        error: 'titulo, contenido y usuario_id son requeridos'
      });
    }

    const { data, error } = await supabase
      .from('posts')
      .insert([{ titulo, contenido, usuario_id }])
      .select();

    if (error) throw error;

    res.status(201).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Paso 3: Probar

```bash
# Crear un post
curl -X POST http://localhost:3001/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Mi primer post",
    "contenido": "Este es el contenido",
    "usuario_id": 1
  }'

# Obtener posts de un usuario
curl http://localhost:3001/api/usuarios/1/posts
```

---

## 5. Agregar Paginación

**Objetivo**: No devolver todos los usuarios de una vez, sino por páginas.

### Implementación

Modifica el endpoint GET `/api/usuarios`:

```javascript
app.get('/api/usuarios', async (req, res) => {
  try {
    // Obtener parámetros de query string
    const page = parseInt(req.query.page) || 1;        // Página actual (default: 1)
    const limit = parseInt(req.query.limit) || 10;     // Items por página (default: 10)

    // Calcular offset
    const offset = (page - 1) * limit;

    // Query con paginación
    const { data, error, count } = await supabase
      .from('usuarios')
      .select('*', { count: 'exact' })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    // Calcular metadata de paginación
    const totalPages = Math.ceil(count / limit);

    res.json({
      data: data,
      pagination: {
        page: page,
        limit: limit,
        total: count,
        totalPages: totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Uso

```bash
# Página 1 (primeros 10 usuarios)
curl http://localhost:3001/api/usuarios?page=1&limit=10

# Página 2
curl http://localhost:3001/api/usuarios?page=2&limit=10

# 5 usuarios por página
curl http://localhost:3001/api/usuarios?page=1&limit=5
```

**Respuesta**:

```json
{
  "data": [
    { "id": 1, "nombre": "Ana", ... },
    { "id": 2, "nombre": "Carlos", ... }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

## 6. Implementar Búsqueda

**Objetivo**: Buscar usuarios por nombre o email.

### Implementación

Agrega un nuevo endpoint:

```javascript
/**
 * GET /api/usuarios/search
 * Buscar usuarios por nombre o email
 *
 * Query Parameters:
 * - q: Término de búsqueda
 *
 * Example: GET /api/usuarios/search?q=ana
 */
app.get('/api/usuarios/search', async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        error: 'Parámetro de búsqueda "q" es requerido'
      });
    }

    // Buscar en nombre O email (insensible a mayúsculas)
    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .or(`nombre.ilike.%${q}%,email.ilike.%${q}%`);

    if (error) throw error;

    res.json({
      query: q,
      results: data.length,
      data: data
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Uso

```bash
# Buscar usuarios que contengan "ana" en nombre o email
curl http://localhost:3001/api/usuarios/search?q=ana

# Respuesta:
{
  "query": "ana",
  "results": 2,
  "data": [
    { "id": 1, "nombre": "Ana Silva", ... },
    { "id": 5, "nombre": "Mariana López", ... }
  ]
}
```

**⚠️ Orden importante**: Coloca este endpoint **ANTES** de `/api/usuarios/:id`

---

## 7. Agregar Autenticación Básica

**Objetivo**: Proteger endpoints con API Key simple.

### Paso 1: Crear Middleware de Autenticación

Agrega en [index.js](src/index.js) antes de las rutas:

```javascript
/**
 * Middleware de autenticación simple con API Key
 */
function requireApiKey(req, res, next) {
  const apiKey = req.headers['x-api-key'];

  // Verificar si la API key coincide
  // En producción, guarda esto en variables de entorno
  if (apiKey !== 'mi-api-key-secreta') {
    return res.status(401).json({
      error: 'No autorizado. API Key inválida o ausente'
    });
  }

  // Si es válida, continuar al siguiente middleware/ruta
  next();
}
```

### Paso 2: Proteger Endpoints

```javascript
// Proteger POST (crear usuario)
app.post('/api/usuarios', requireApiKey, async (req, res) => {
  // ... código existente
});

// Proteger PUT (actualizar)
app.put('/api/usuarios/:id', requireApiKey, async (req, res) => {
  // ... código existente
});

// Proteger DELETE
app.delete('/api/usuarios/:id', requireApiKey, async (req, res) => {
  // ... código existente
});

// GET queda público (no requiere autenticación)
```

### Paso 3: Agregar API Key al .env

Agrega en [.env](.env):

```env
API_KEY=mi-api-key-secreta-123
```

### Paso 4: Actualizar Middleware

```javascript
function requireApiKey(req, res, next) {
  const apiKey = req.headers['x-api-key'];
  const validApiKey = process.env.API_KEY;

  if (apiKey !== validApiKey) {
    return res.status(401).json({
      error: 'No autorizado. API Key inválida o ausente'
    });
  }

  next();
}
```

### Uso

```bash
# Sin API Key (falla)
curl -X POST http://localhost:3001/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Ana","email":"ana@email.com","edad":27}'

# Respuesta: 401 Unauthorized

# Con API Key (funciona)
curl -X POST http://localhost:3001/api/usuarios \
  -H "Content-Type: application/json" \
  -H "x-api-key: mi-api-key-secreta-123" \
  -d '{"nombre":"Ana","email":"ana@email.com","edad":27}'

# Respuesta: 201 Created
```

---

## 8. Mejorar el Manejo de Errores

**Objetivo**: Centralizar el manejo de errores.

### Paso 1: Crear Manejador de Errores Global

Agrega al final de [index.js](src/index.js), **ANTES** de `app.listen()`:

```javascript
/**
 * Middleware de manejo de errores global
 * Este debe ir al FINAL, después de todas las rutas
 */
app.use((err, req, res, next) => {
  console.error('Error:', err);

  // Determinar status code
  const statusCode = err.statusCode || 500;

  // Respuesta de error estandarizada
  res.status(statusCode).json({
    error: {
      message: err.message,
      status: statusCode,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    }
  });
});

/**
 * Ruta 404 - No encontrada
 * Para cualquier ruta que no coincida
 */
app.use((req, res) => {
  res.status(404).json({
    error: {
      message: `Ruta no encontrada: ${req.method} ${req.url}`,
      status: 404
    }
  });
});
```

### Paso 2: Usar en Endpoints

Ahora puedes simplificar los endpoints:

```javascript
app.get('/api/usuarios', async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('usuarios')
      .select('*');

    if (error) throw error;
    res.json(data);

  } catch (error) {
    // Pasar error al middleware global
    next(error);
  }
});
```

---

## 9. Agregar Logging

**Objetivo**: Registrar todas las peticiones para debugging.

### Opción A: Logging Manual

Agrega middleware al inicio:

```javascript
// Middleware de logging
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});
```

### Opción B: Usar Morgan (Recomendado)

**Paso 1**: Instalar

```bash
npm install morgan
```

**Paso 2**: Importar y usar

```javascript
import morgan from 'morgan';

// Usar formato 'dev' para desarrollo
app.use(morgan('dev'));

// O formato combinado para producción
// app.use(morgan('combined'));
```

**Output**:

```
GET /api/usuarios 200 45.123 ms - 1234
POST /api/usuarios 201 89.456 ms - 456
GET /api/usuarios/999 404 12.789 ms - 32
```

---

## 10. Configurar CORS Específico

**Objetivo**: Permitir solo dominios específicos (seguridad).

### Configuración Actual (Insegura)

```javascript
app.use(cors());  // Permite TODOS los orígenes (*)
```

### Configuración Segura

```javascript
// Configuración de CORS
const corsOptions = {
  origin: function (origin, callback) {
    // Lista de dominios permitidos
    const allowedOrigins = [
      'http://localhost:3000',           // Frontend local
      'https://tu-app.com',              // Producción
      'https://www.tu-app.com'
    ];

    // Permitir peticiones sin origin (Postman, curl, apps móviles)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('No permitido por CORS'));
    }
  },
  credentials: true,                    // Permitir cookies
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
```

### Configuración con Variables de Entorno

**En .env**:

```env
ALLOWED_ORIGINS=http://localhost:3000,https://tu-app.com
```

**En index.js**:

```javascript
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || ['*'];

const corsOptions = {
  origin: allowedOrigins,
  credentials: true
};

app.use(cors(corsOptions));
```

---

## 💡 Resumen de Comandos Útiles

```bash
# Desarrollo
npm run dev              # Modo desarrollo (auto-reload)
npm start                # Modo producción

# Instalar nuevas dependencias
npm install <paquete>    # Producción
npm install -D <paquete> # Solo desarrollo

# Limpiar y reinstalar
rm -rf node_modules
npm install

# Ver logs del servidor
# (mantén la terminal abierta mientras corre)

# Probar endpoints
curl http://localhost:3001/api/usuarios
```

---

## 📚 Siguientes Pasos

Ahora que sabes hacer las tareas más comunes:

1. **[Solución de Problemas](SOLUCION_PROBLEMAS.md)** - Ayuda cuando algo falla
2. **[Código Explicado](CODIGO_EXPLICADO.md)** - Repasa cómo funciona el código

---

## 💡 Tips Finales

1. **Siempre prueba** tus cambios con curl o Postman
2. **Lee los errores** en la consola del servidor
3. **Usa console.log()** para debuggear
4. **Revisa Supabase Dashboard** para ver los datos
5. **Haz commits frecuentes** con git
6. **Documenta** tus cambios

---

**¿Algo no funciona? → [SOLUCION_PROBLEMAS.md](SOLUCION_PROBLEMAS.md)**
