# 🔌 API Referencia - padd-backend

Documentación completa de todos los endpoints disponibles en la API.

## 📖 Tabla de Contenidos

1. [Información General](#información-general)
2. [Endpoints Disponibles](#endpoints-disponibles)
3. [GET /api/usuarios](#1-get-apiusuarios)
4. [GET /api/usuarios/:id](#2-get-apiusuariosid)
5. [POST /api/usuarios](#3-post-apiusuarios)
6. [PUT /api/usuarios/:id](#4-put-apiusuariosid)
7. [DELETE /api/usuarios/:id](#5-delete-apiusuariosid)
8. [Códigos de Estado HTTP](#códigos-de-estado-http)
9. [Manejo de Errores](#manejo-de-errores)
10. [Ejemplos con Diferentes Herramientas](#ejemplos-con-diferentes-herramientas)

---

## Información General

### URL Base

```
http://localhost:3001
```

**Nota**: El puerto puede variar según tu configuración en `.env` (variable `PORT`)

### Formato de Datos

- **Request**: JSON (Content-Type: application/json)
- **Response**: JSON

### Autenticación

❌ **No requiere autenticación** (actualmente es una API pública)

⚠️ En producción, esto sería un riesgo de seguridad. Deberías agregar autenticación.

### CORS

✅ **Habilitado** para todos los orígenes (`*`)

Puedes hacer peticiones desde cualquier dominio.

---

## Endpoints Disponibles

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| GET | `/api/usuarios` | Obtener todos los usuarios | No |
| GET | `/api/usuarios/:id` | Obtener un usuario específico | No |
| POST | `/api/usuarios` | Crear un nuevo usuario | No |
| PUT | `/api/usuarios/:id` | Actualizar un usuario existente | No |
| DELETE | `/api/usuarios/:id` | Eliminar un usuario | No |

---

## 1. GET /api/usuarios

Obtiene la lista completa de todos los usuarios en la base de datos.

### Request

```http
GET /api/usuarios HTTP/1.1
Host: localhost:3001
```

**No requiere body ni parámetros**

### Response (Éxito)

**Status Code**: `200 OK`

```json
[
  {
    "id": 1,
    "nombre": "Ana Silva",
    "email": "ana@email.com",
    "edad": 27
  },
  {
    "id": 2,
    "nombre": "Carlos Pérez",
    "email": "carlos@email.com",
    "edad": 32
  },
  {
    "id": 3,
    "nombre": "María González",
    "email": "maria@email.com",
    "edad": 25
  }
]
```

### Response (Lista Vacía)

Si no hay usuarios registrados:

```json
[]
```

### Response (Error)

**Status Code**: `500 Internal Server Error`

```json
{
  "error": "Mensaje descriptivo del error"
}
```

### Ejemplos de Uso

#### cURL (Terminal)

```bash
curl http://localhost:3001/api/usuarios
```

#### JavaScript (Fetch API)

```javascript
fetch('http://localhost:3001/api/usuarios')
  .then(response => response.json())
  .then(usuarios => {
    console.log('Usuarios:', usuarios)
    // Usuarios: [{id: 1, nombre: "Ana Silva", ...}, ...]
  })
  .catch(error => console.error('Error:', error))
```

#### JavaScript (Async/Await)

```javascript
async function obtenerUsuarios() {
  try {
    const response = await fetch('http://localhost:3001/api/usuarios')
    const usuarios = await response.json()
    console.log(usuarios)
  } catch (error) {
    console.error('Error:', error)
  }
}

obtenerUsuarios()
```

#### Python (requests)

```python
import requests

response = requests.get('http://localhost:3001/api/usuarios')
usuarios = response.json()
print(usuarios)
```

### ¿Qué hace internamente?

1. Recibe petición GET
2. Ejecuta query SQL: `SELECT * FROM usuarios`
3. Devuelve todos los registros en formato JSON

### Casos de Uso

- Mostrar lista de usuarios en una aplicación web
- Generar reportes
- Poblar un dropdown/select con usuarios
- Dashboard administrativo

---

## 2. GET /api/usuarios/:id

Obtiene la información de un usuario específico por su ID.

### Request

```http
GET /api/usuarios/1 HTTP/1.1
Host: localhost:3001
```

**Parámetros de URL**:
- `:id` (Number) - ID del usuario a buscar

### Response (Éxito)

**Status Code**: `200 OK`

```json
{
  "id": 1,
  "nombre": "Ana Silva",
  "email": "ana@email.com",
  "edad": 27
}
```

### Response (Usuario No Encontrado)

**Status Code**: `404 Not Found`

```json
{
  "error": "Usuario no encontrado"
}
```

### Response (Error del Servidor)

**Status Code**: `500 Internal Server Error`

```json
{
  "error": "Mensaje descriptivo del error"
}
```

### Ejemplos de Uso

#### cURL

```bash
# Obtener usuario con ID 1
curl http://localhost:3001/api/usuarios/1
```

#### JavaScript (Fetch)

```javascript
const usuarioId = 1

fetch(`http://localhost:3001/api/usuarios/${usuarioId}`)
  .then(response => {
    if (response.status === 404) {
      console.log('Usuario no encontrado')
      return null
    }
    return response.json()
  })
  .then(usuario => {
    if (usuario) {
      console.log('Usuario:', usuario)
    }
  })
```

#### Python

```python
import requests

usuario_id = 1
response = requests.get(f'http://localhost:3001/api/usuarios/{usuario_id}')

if response.status_code == 404:
    print('Usuario no encontrado')
else:
    usuario = response.json()
    print(usuario)
```

### ¿Qué hace internamente?

1. Extrae el ID de la URL (`req.params.id`)
2. Ejecuta query SQL: `SELECT * FROM usuarios WHERE id = ?`
3. Si encuentra el usuario → devuelve el objeto
4. Si no encuentra → devuelve error 404

### Casos de Uso

- Mostrar perfil de usuario
- Cargar datos para editar un usuario
- Verificar si un usuario existe
- Obtener detalles específicos

---

## 3. POST /api/usuarios

Crea un nuevo usuario en la base de datos.

### Request

```http
POST /api/usuarios HTTP/1.1
Host: localhost:3001
Content-Type: application/json

{
  "nombre": "Ana Silva",
  "email": "ana@email.com",
  "edad": 27
}
```

**Body (JSON)**:

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `nombre` | String | ✅ Sí | Nombre completo del usuario |
| `email` | String | ✅ Sí | Correo electrónico |
| `edad` | Number | ✅ Sí | Edad en años (entero) |

### Response (Éxito)

**Status Code**: `201 Created`

```json
{
  "id": 4,
  "nombre": "Ana Silva",
  "email": "ana@email.com",
  "edad": 27
}
```

**Nota**: El `id` es generado automáticamente por la base de datos.

### Response (Error)

**Status Code**: `500 Internal Server Error`

```json
{
  "error": "Mensaje descriptivo del error"
}
```

### Validaciones

⚠️ **Importante**: Actualmente NO hay validaciones implementadas.

Podrías enviar:
- Email inválido (`"email": "no-es-un-email"`)
- Edad negativa (`"edad": -5`)
- Campos vacíos

**Recomendación**: Agregar validación con librerías como `express-validator` o `Joi`.

### Ejemplos de Uso

#### cURL

```bash
curl -X POST http://localhost:3001/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Ana Silva",
    "email": "ana@email.com",
    "edad": 27
  }'
```

#### JavaScript (Fetch)

```javascript
const nuevoUsuario = {
  nombre: "Ana Silva",
  email: "ana@email.com",
  edad: 27
}

fetch('http://localhost:3001/api/usuarios', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(nuevoUsuario)
})
  .then(response => response.json())
  .then(usuario => {
    console.log('Usuario creado:', usuario)
    console.log('ID asignado:', usuario.id)
  })
  .catch(error => console.error('Error:', error))
```

#### JavaScript (Async/Await)

```javascript
async function crearUsuario(datos) {
  try {
    const response = await fetch('http://localhost:3001/api/usuarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    })

    const usuario = await response.json()
    return usuario
  } catch (error) {
    console.error('Error:', error)
    throw error
  }
}

// Uso
crearUsuario({
  nombre: "Carlos Pérez",
  email: "carlos@email.com",
  edad: 32
}).then(usuario => {
  console.log('Creado:', usuario)
})
```

#### Python

```python
import requests

nuevo_usuario = {
    "nombre": "Ana Silva",
    "email": "ana@email.com",
    "edad": 27
}

response = requests.post(
    'http://localhost:3001/api/usuarios',
    json=nuevo_usuario
)

usuario_creado = response.json()
print(f"Usuario creado con ID: {usuario_creado['id']}")
```

### ¿Qué hace internamente?

1. Recibe el JSON en `req.body`
2. Extrae `nombre`, `email`, `edad`
3. Ejecuta SQL: `INSERT INTO usuarios (nombre, email, edad) VALUES (?, ?, ?)`
4. La base de datos genera un `id` automático
5. Devuelve el usuario completo (incluyendo el `id`)

### Casos de Uso

- Formulario de registro
- Importar usuarios desde un archivo
- Sistema de invitaciones
- Panel de administración

---

## 4. PUT /api/usuarios/:id

Actualiza la información de un usuario existente.

### Request

```http
PUT /api/usuarios/1 HTTP/1.1
Host: localhost:3001
Content-Type: application/json

{
  "nombre": "Ana Carolina Silva",
  "email": "ana.silva@email.com",
  "edad": 28
}
```

**Parámetros de URL**:
- `:id` (Number) - ID del usuario a actualizar

**Body (JSON)**:

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `nombre` | String | ✅ Sí | Nuevo nombre |
| `email` | String | ✅ Sí | Nuevo email |
| `edad` | Number | ✅ Sí | Nueva edad |

⚠️ **Importante**: Debes enviar **TODOS** los campos, incluso los que no cambien.

No soporta actualizaciones parciales (PATCH).

### Response (Éxito)

**Status Code**: `200 OK`

```json
{
  "id": 1,
  "nombre": "Ana Carolina Silva",
  "email": "ana.silva@email.com",
  "edad": 28
}
```

### Response (Usuario No Encontrado)

**Status Code**: `404 Not Found`

```json
{
  "error": "Usuario no encontrado"
}
```

### Response (Error)

**Status Code**: `500 Internal Server Error`

```json
{
  "error": "Mensaje descriptivo del error"
}
```

### Ejemplos de Uso

#### cURL

```bash
curl -X PUT http://localhost:3001/api/usuarios/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Ana Carolina Silva",
    "email": "ana.silva@email.com",
    "edad": 28
  }'
```

#### JavaScript (Fetch)

```javascript
const usuarioId = 1
const datosActualizados = {
  nombre: "Ana Carolina Silva",
  email: "ana.silva@email.com",
  edad: 28
}

fetch(`http://localhost:3001/api/usuarios/${usuarioId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(datosActualizados)
})
  .then(response => {
    if (response.status === 404) {
      throw new Error('Usuario no encontrado')
    }
    return response.json()
  })
  .then(usuario => {
    console.log('Usuario actualizado:', usuario)
  })
  .catch(error => console.error('Error:', error))
```

#### Python

```python
import requests

usuario_id = 1
datos_actualizados = {
    "nombre": "Ana Carolina Silva",
    "email": "ana.silva@email.com",
    "edad": 28
}

response = requests.put(
    f'http://localhost:3001/api/usuarios/{usuario_id}',
    json=datos_actualizados
)

if response.status_code == 404:
    print('Usuario no encontrado')
else:
    usuario = response.json()
    print('Usuario actualizado:', usuario)
```

### ¿Qué hace internamente?

1. Extrae `id` de la URL
2. Extrae datos nuevos del body
3. Ejecuta SQL: `UPDATE usuarios SET nombre=?, email=?, edad=? WHERE id=?`
4. Busca el registro actualizado
5. Si existe → devuelve usuario actualizado
6. Si no existe → error 404

### Casos de Uso

- Formulario de edición de perfil
- Actualización masiva de datos
- Corrección de errores
- Panel de administración

### Mejora Recomendada

Implementar **PATCH** para actualizaciones parciales:

```javascript
// Actualizar solo el email
PATCH /api/usuarios/1
{
  "email": "nuevo@email.com"
}
// Los demás campos quedan sin cambios
```

---

## 5. DELETE /api/usuarios/:id

Elimina un usuario de la base de datos.

### Request

```http
DELETE /api/usuarios/1 HTTP/1.1
Host: localhost:3001
```

**Parámetros de URL**:
- `:id` (Number) - ID del usuario a eliminar

**No requiere body**

### Response (Éxito)

**Status Code**: `200 OK`

```json
{
  "message": "Usuario eliminado correctamente"
}
```

### Response (Error)

**Status Code**: `500 Internal Server Error`

```json
{
  "error": "Mensaje descriptivo del error"
}
```

⚠️ **Nota**: Actualmente NO verifica si el usuario existía antes de eliminar.

Siempre devuelve éxito, incluso si el ID no existe.

### Ejemplos de Uso

#### cURL

```bash
curl -X DELETE http://localhost:3001/api/usuarios/1
```

#### JavaScript (Fetch)

```javascript
const usuarioId = 1

fetch(`http://localhost:3001/api/usuarios/${usuarioId}`, {
  method: 'DELETE'
})
  .then(response => response.json())
  .then(result => {
    console.log(result.message)
    // "Usuario eliminado correctamente"
  })
  .catch(error => console.error('Error:', error))
```

#### JavaScript (Con Confirmación)

```javascript
async function eliminarUsuario(id) {
  const confirmar = confirm('¿Estás seguro de eliminar este usuario?')

  if (!confirmar) {
    console.log('Operación cancelada')
    return
  }

  try {
    const response = await fetch(`http://localhost:3001/api/usuarios/${id}`, {
      method: 'DELETE'
    })
    const result = await response.json()
    console.log(result.message)
  } catch (error) {
    console.error('Error:', error)
  }
}

eliminarUsuario(1)
```

#### Python

```python
import requests

usuario_id = 1

response = requests.delete(f'http://localhost:3001/api/usuarios/{usuario_id}')
result = response.json()
print(result['message'])
```

### ¿Qué hace internamente?

1. Extrae `id` de la URL
2. Ejecuta SQL: `DELETE FROM usuarios WHERE id=?`
3. Devuelve mensaje de éxito

### Casos de Uso

- Borrar cuenta de usuario
- Limpieza de datos
- Eliminación administrativa
- Funcionalidad de "dar de baja"

### Mejora Recomendada

Verificar si el usuario existe antes de eliminar:

```javascript
app.delete('/api/usuarios/:id', async (req, res) => {
  const { id } = req.params

  // Primero verificar si existe
  const { data: usuario } = await supabase
    .from('usuarios')
    .select('*')
    .eq('id', id)
    .single()

  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' })
  }

  // Ahora sí eliminar
  await supabase.from('usuarios').delete().eq('id', id)
  res.json({ message: 'Usuario eliminado correctamente' })
})
```

---

## Códigos de Estado HTTP

Esta API usa los siguientes códigos de estado:

| Código | Nombre | Significado | Cuándo se usa |
|--------|--------|-------------|---------------|
| `200` | OK | Éxito general | GET, PUT, DELETE exitosos |
| `201` | Created | Recurso creado | POST exitoso |
| `404` | Not Found | No encontrado | GET/PUT de usuario inexistente |
| `500` | Internal Server Error | Error del servidor | Cualquier error no manejado |

### Códigos NO implementados (pero deberían)

| Código | Nombre | Cuándo usarlo |
|--------|--------|---------------|
| `400` | Bad Request | Datos inválidos en el body |
| `401` | Unauthorized | Sin autenticación |
| `403` | Forbidden | Sin permisos |
| `422` | Unprocessable Entity | Validación fallida |

---

## Manejo de Errores

### Formato de Error Estándar

Todos los errores devuelven un objeto JSON:

```json
{
  "error": "Descripción del error"
}
```

### Ejemplos de Errores

#### Error de Conexión a Supabase

```json
{
  "error": "Failed to fetch"
}
```

#### Error de Formato JSON

Si envías JSON malformado:

```json
{
  "error": "Unexpected token..."
}
```

### Cómo Manejar Errores en el Cliente

#### JavaScript

```javascript
async function obtenerUsuario(id) {
  try {
    const response = await fetch(`http://localhost:3001/api/usuarios/${id}`)

    // Verificar status code
    if (!response.ok) {
      if (response.status === 404) {
        console.log('Usuario no encontrado')
        return null
      } else if (response.status === 500) {
        console.error('Error del servidor')
        return null
      }
    }

    const usuario = await response.json()
    return usuario

  } catch (error) {
    // Error de red o parsing
    console.error('Error de conexión:', error)
    return null
  }
}
```

#### Python

```python
import requests

try:
    response = requests.get('http://localhost:3001/api/usuarios/1')
    response.raise_for_status()  # Lanza excepción si status >= 400

    usuario = response.json()
    print(usuario)

except requests.exceptions.HTTPError as e:
    if e.response.status_code == 404:
        print('Usuario no encontrado')
    else:
        print(f'Error HTTP: {e}')

except requests.exceptions.RequestException as e:
    print(f'Error de conexión: {e}')
```

---

## Ejemplos con Diferentes Herramientas

### 1. Postman

**Crear Petición GET:**

1. Nuevo Request → GET
2. URL: `http://localhost:3001/api/usuarios`
3. Send

**Crear Petición POST:**

1. Nuevo Request → POST
2. URL: `http://localhost:3001/api/usuarios`
3. Body → raw → JSON
4. Pegar:
   ```json
   {
     "nombre": "Test User",
     "email": "test@email.com",
     "edad": 25
   }
   ```
5. Send

### 2. Insomnia

Similar a Postman, interfaz más minimalista.

### 3. HTTPie (Terminal)

```bash
# GET
http GET http://localhost:3001/api/usuarios

# POST
http POST http://localhost:3001/api/usuarios \
  nombre="Ana Silva" \
  email="ana@email.com" \
  edad:=27

# PUT
http PUT http://localhost:3001/api/usuarios/1 \
  nombre="Ana Silva" \
  email="ana@email.com" \
  edad:=28

# DELETE
http DELETE http://localhost:3001/api/usuarios/1
```

### 4. Navegador (Solo GET)

Abre en tu navegador:

```
http://localhost:3001/api/usuarios
http://localhost:3001/api/usuarios/1
```

Para POST/PUT/DELETE necesitas usar la consola de desarrollo:

```javascript
// Abrir DevTools (F12) y pegar en Console
fetch('http://localhost:3001/api/usuarios', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    nombre: "Test",
    email: "test@email.com",
    edad: 25
  })
}).then(r => r.json()).then(console.log)
```

---

## 📚 Siguientes Pasos

Ahora que conoces todos los endpoints:

1. **[Código Explicado](CODIGO_EXPLICADO.md)** - Ve cómo está implementado cada endpoint
2. **[Tareas Comunes](TAREAS_COMUNES.md)** - Aprende a modificar y extender la API
3. **[Solución de Problemas](SOLUCION_PROBLEMAS.md)** - Ayuda cuando algo no funciona

---

## 💡 Resumen Rápido

```
GET    /api/usuarios      → Lista todos
GET    /api/usuarios/:id  → Obtiene uno
POST   /api/usuarios      → Crea nuevo
PUT    /api/usuarios/:id  → Actualiza
DELETE /api/usuarios/:id  → Elimina
```

**Formato**: JSON
**Autenticación**: No requerida
**CORS**: Habilitado
**Base URL**: http://localhost:3001

---

**¿Listo para ver el código? → [CODIGO_EXPLICADO.md](CODIGO_EXPLICADO.md)**
