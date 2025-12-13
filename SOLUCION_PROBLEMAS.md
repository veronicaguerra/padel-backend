# 🔧 Solución de Problemas - padd-backend

Guía completa para resolver errores comunes en el proyecto.

## 📖 Tabla de Contenidos

1. [Problemas de Instalación](#problemas-de-instalación)
2. [Problemas al Iniciar el Servidor](#problemas-al-iniciar-el-servidor)
3. [Errores de Conexión a Supabase](#errores-de-conexión-a-supabase)
4. [Errores en Peticiones HTTP](#errores-en-peticiones-http)
5. [Errores de Base de Datos](#errores-de-base-de-datos)
6. [Problemas con CORS](#problemas-con-cors)
7. [Errores de Sintaxis JavaScript](#errores-de-sintaxis-javascript)
8. [Problemas de Performance](#problemas-de-performance)
9. [Debugging Tips](#debugging-tips)
10. [Checklist de Verificación](#checklist-de-verificación)

---

## Problemas de Instalación

### ❌ Error: "npm: command not found"

**Síntoma**:
```bash
$ npm install
bash: npm: command not found
```

**Causa**: Node.js/npm no está instalado

**Solución**:
1. Instala Node.js desde [nodejs.org](https://nodejs.org)
2. Verifica: `node --version` y `npm --version`
3. Reinicia tu terminal

---

### ❌ Error: "Cannot find module..."

**Síntoma**:
```bash
Error: Cannot find module 'express'
```

**Causa**: Dependencias no instaladas

**Solución**:
```bash
# Instalar todas las dependencias
npm install

# O específicamente:
npm install express @supabase/supabase-js cors dotenv
```

---

### ❌ Error de Permisos en npm

**Síntoma**:
```bash
EACCES: permission denied
```

**Solución**:

**macOS/Linux**:
```bash
# NO uses sudo npm install (inseguro)
# En su lugar, cambia propietario de carpeta npm:
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules
```

**Windows**:
- Ejecuta la terminal como Administrador

---

### ❌ "node_modules" es Muy Grande

**Síntoma**: Carpeta node_modules ocupa mucho espacio

**Solución**:
- Es normal (puede ser 100+ MB)
- **NO subas a GitHub** (ya está en .gitignore)
- Para limpiar: `rm -rf node_modules && npm install`

---

## Problemas al Iniciar el Servidor

### ❌ Error: "Port 3001 is already in use"

**Síntoma**:
```bash
Error: listen EADDRINUSE: address already in use :::3001
```

**Causa**: Otro proceso está usando el puerto 3001

**Soluciones**:

**Opción 1**: Cambiar el puerto

Edita `.env`:
```env
PORT=3002
```

**Opción 2**: Matar el proceso que usa el puerto

**macOS/Linux**:
```bash
# Encontrar el proceso
lsof -i :3001

# Matar el proceso (reemplaza PID)
kill -9 <PID>
```

**Windows**:
```powershell
# Encontrar el proceso
netstat -ano | findstr :3001

# Matar el proceso
taskkill /PID <PID> /F
```

---

### ❌ Error: "Cannot read properties of undefined (reading 'env')"

**Síntoma**:
```bash
TypeError: Cannot read properties of undefined (reading 'env')
```

**Causa**: Archivo `.env` no existe o no se carga

**Solución**:

1. Verifica que `.env` exista en la raíz del proyecto
2. Asegúrate de que tenga las variables:
   ```env
   PORT=3001
   SUPABASE_URL=https://...
   SUPABASE_ANON_KEY=eyJ...
   ```
3. Reinicia el servidor

---

### ❌ Server Inicia Pero No Responde

**Síntoma**:
```bash
Servidor corriendo en puerto 3001
# Pero curl no funciona
```

**Diagnóstico**:

```bash
# Verificar que el servidor escuche
curl http://localhost:3001/api/usuarios

# Verificar con telnet
telnet localhost 3001
```

**Soluciones**:

1. Verifica que el puerto sea correcto
2. Prueba con `127.0.0.1` en vez de `localhost`:
   ```bash
   curl http://127.0.0.1:3001/api/usuarios
   ```
3. Revisa firewall

---

## Errores de Conexión a Supabase

### ❌ Error: "Invalid API key"

**Síntoma**:
```json
{
  "error": "Invalid API key"
}
```

**Causa**: SUPABASE_ANON_KEY incorrecta

**Solución**:

1. Ve a Supabase → Project Settings → API
2. Copia la clave **anon** / **public**
3. Pégala en `.env`:
   ```env
   SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
4. **No debe tener espacios** ni saltos de línea
5. Reinicia el servidor

---

### ❌ Error: "Failed to fetch"

**Síntoma**:
```json
{
  "error": "Failed to fetch"
}
```

**Causas Posibles**:

1. **Sin Internet**: Verifica conexión
2. **URL Incorrecta**: Revisa `SUPABASE_URL` en `.env`
3. **Proyecto Pausado**: Supabase pausa proyectos inactivos (plan gratis)

**Solución**:

```bash
# Verificar URL
echo $SUPABASE_URL  # Debe ser https://xxx.supabase.co

# Probar conectividad
curl https://TU_PROYECTO.supabase.co
```

---

### ❌ Error: "relation 'usuarios' does not exist"

**Síntoma**:
```json
{
  "error": "relation \"usuarios\" does not exist"
}
```

**Causa**: Tabla no existe en Supabase

**Solución**:

1. Ve a Supabase → Table Editor
2. Verifica que la tabla `usuarios` exista
3. Si no, créala:

```sql
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  email TEXT NOT NULL,
  edad INTEGER NOT NULL
);
```

---

### ❌ Error: "Row Level Security (RLS) is enabled"

**Síntoma**:
```json
{
  "error": "new row violates row-level security policy"
}
```

**Causa**: RLS activado pero sin policies

**Solución**:

**Opción 1**: Desactivar RLS (solo desarrollo)

1. Ve a Supabase → Table Editor → usuarios
2. Settings → Disable RLS

**Opción 2**: Crear policy (recomendado)

```sql
-- Permitir todas las operaciones (solo desarrollo)
CREATE POLICY "Allow all" ON usuarios
FOR ALL
USING (true)
WITH CHECK (true);
```

---

## Errores en Peticiones HTTP

### ❌ Error 404: "Not Found"

**Síntoma**:
```json
{
  "error": "Ruta no encontrada: GET /api/usuario"
}
```

**Causa**: URL incorrecta

**Solución**:

Verifica la URL:
- ✅ Correcto: `/api/usuarios` (plural)
- ❌ Incorrecto: `/api/usuario` (singular)

---

### ❌ Error 400: "Bad Request"

**Síntoma**:
```json
{
  "error": "Unexpected token..."
}
```

**Causa**: JSON malformado en el body

**Solución**:

Verifica el JSON:

```bash
# ❌ Incorrecto (comillas simples, coma extra)
curl -d "{'nombre':'Ana',}" ...

# ✅ Correcto (comillas dobles, sin coma extra)
curl -d '{"nombre":"Ana"}' ...
```

Usa un validador JSON: [jsonlint.com](https://jsonlint.com/)

---

### ❌ Error 500: "Internal Server Error"

**Síntoma**:
```json
{
  "error": "Cannot read property 'nombre' of undefined"
}
```

**Diagnóstico**:

1. **Revisa la terminal del servidor** (ahí aparece el error completo)
2. Lee el stack trace

**Causas Comunes**:

- Olvidaste enviar el body
- Campo mal escrito (`name` vs `nombre`)
- Error de sintaxis en el código

**Solución**:

```javascript
// Agregar logging para debuggear
app.post('/api/usuarios', async (req, res) => {
  console.log('Body recibido:', req.body);  // ← Agregar esto
  // ...
});
```

---

### ❌ "Empty Response" o Sin Respuesta

**Síntoma**: La petición nunca termina

**Causa**: Olvidaste enviar una respuesta

**Código Problemático**:

```javascript
app.get('/api/usuarios', async (req, res) => {
  const { data } = await supabase.from('usuarios').select('*');
  // ❌ Falta: res.json(data)
});
```

**Solución**:

```javascript
app.get('/api/usuarios', async (req, res) => {
  const { data } = await supabase.from('usuarios').select('*');
  res.json(data);  // ✅ Siempre envía respuesta
});
```

---

## Errores de Base de Datos

### ❌ Error: "duplicate key value violates unique constraint"

**Síntoma**:
```json
{
  "error": "duplicate key value violates unique constraint \"usuarios_pkey\""
}
```

**Causa**: Intentas insertar un ID que ya existe

**Solución**:

No especifiques el `id` al insertar:

```javascript
// ❌ Incorrecto
.insert([{ id: 1, nombre: "Ana", ... }])

// ✅ Correcto (PostgreSQL genera el id automáticamente)
.insert([{ nombre: "Ana", ... }])
```

---

### ❌ Error: "column does not exist"

**Síntoma**:
```json
{
  "error": "column \"telefono\" does not exist"
}
```

**Causa**: Intentas acceder a una columna que no existe

**Solución**:

1. Verifica que la columna exista en Supabase
2. Revisa el nombre (mayúsculas/minúsculas importan)
3. Si no existe, créala:

```sql
ALTER TABLE usuarios ADD COLUMN telefono TEXT;
```

---

### ❌ Error: "null value in column violates not-null constraint"

**Síntoma**:
```json
{
  "error": "null value in column \"nombre\" violates not-null constraint"
}
```

**Causa**: Campo requerido está vacío

**Solución**:

Asegúrate de enviar todos los campos requeridos:

```javascript
// Validación
if (!nombre || !email || !edad) {
  return res.status(400).json({
    error: 'Todos los campos son requeridos'
  });
}
```

---

## Problemas con CORS

### ❌ Error: "CORS policy: No 'Access-Control-Allow-Origin' header"

**Síntoma** (en navegador):
```
Access to fetch at 'http://localhost:3001/api/usuarios' from origin
'http://localhost:3000' has been blocked by CORS policy
```

**Causa**: CORS no configurado o configurado mal

**Solución**:

Verifica que tengas:

```javascript
import cors from 'cors';
app.use(cors());
```

**Si usas opciones específicas**:

```javascript
app.use(cors({
  origin: 'http://localhost:3000'  // Ajusta a tu frontend
}));
```

---

### ❌ CORS Funciona en Postman pero NO en Navegador

**Explicación**: Postman no aplica políticas CORS

**Solución**: Configura CORS correctamente (solo afecta navegadores)

---

## Errores de Sintaxis JavaScript

### ❌ SyntaxError: "Unexpected token"

**Síntoma**:
```bash
SyntaxError: Unexpected token '{'
```

**Causas Comunes**:

1. **Olvidaste importar algo**:
   ```javascript
   // ❌ Falta import
   const app = express();

   // ✅ Correcto
   import express from 'express';
   const app = express();
   ```

2. **Comillas mal cerradas**:
   ```javascript
   // ❌ Comilla simple dentro de comillas simples
   const mensaje = 'Error: can't connect';

   // ✅ Usa backticks o escapa
   const mensaje = `Error: can't connect`;
   ```

---

### ❌ ReferenceError: "X is not defined"

**Síntoma**:
```bash
ReferenceError: supabase is not defined
```

**Causa**: Variable no importada o mal escrita

**Solución**:

```javascript
// Verifica que esté importado
import supabase from './config/supabase.js';
```

---

### ❌ TypeError: "X is not a function"

**Síntoma**:
```bash
TypeError: app.get is not a function
```

**Causa**: `app` no es lo que crees

**Solución**:

```javascript
// Verifica que express esté importado correctamente
import express from 'express';
const app = express();  // app es una función
```

---

## Problemas de Performance

### ❌ Peticiones Muy Lentas

**Síntoma**: Las respuestas toman >5 segundos

**Diagnóstico**:

```javascript
app.get('/api/usuarios', async (req, res) => {
  const inicio = Date.now();

  const { data, error } = await supabase.from('usuarios').select('*');

  const tiempo = Date.now() - inicio;
  console.log(`Query tomó ${tiempo}ms`);

  res.json(data);
});
```

**Causas y Soluciones**:

1. **Muchos datos**: Implementa paginación
2. **Sin índices**: Crea índices en Supabase
3. **Conexión lenta**: Verifica internet
4. **Región de Supabase lejos**: Usa región más cercana

---

### ❌ Memoria Insuficiente

**Síntoma**:
```bash
FATAL ERROR: Reached heap limit
```

**Solución**:

```bash
# Aumentar memoria de Node.js
node --max-old-space-size=4096 src/index.js
```

---

## Debugging Tips

### 1. Usar console.log Estratégicamente

```javascript
app.post('/api/usuarios', async (req, res) => {
  console.log('1. Body recibido:', req.body);

  const { nombre, email, edad } = req.body;
  console.log('2. Datos extraídos:', { nombre, email, edad });

  const { data, error } = await supabase
    .from('usuarios')
    .insert([{ nombre, email, edad }])
    .select();

  console.log('3. Resultado Supabase:', { data, error });

  if (error) {
    console.log('4. ERROR:', error);
    throw error;
  }

  console.log('5. Enviando respuesta:', data[0]);
  res.status(201).json(data[0]);
});
```

### 2. Usar Debugger de Node.js

**En VS Code**:

1. Agrega breakpoint (clic en el margen izquierdo)
2. F5 → Node.js
3. Ejecuta petición
4. Inspecciona variables

### 3. Revisar Logs de Supabase

1. Ve a Supabase → Logs
2. Filtra por errores
3. Ve queries SQL ejecutadas

### 4. Usar Postman Collection

Crea una colección con todas tus peticiones para probar rápido.

### 5. Network Tab del Navegador

1. Abre DevTools (F12)
2. Ve a Network
3. Haz la petición
4. Inspecciona Request/Response

---

## Checklist de Verificación

Cuando algo no funciona, revisa esta lista:

### ✅ Instalación

- [ ] Node.js y npm instalados (`node -v`, `npm -v`)
- [ ] Dependencias instaladas (`node_modules` existe)
- [ ] `.env` existe y tiene las variables correctas
- [ ] `.gitignore` incluye `.env` y `node_modules`

### ✅ Servidor

- [ ] Servidor corriendo (`Servidor corriendo en puerto...`)
- [ ] Puerto correcto (default: 3001)
- [ ] Sin errores en la terminal
- [ ] Puede hacer peticiones a `http://localhost:3001`

### ✅ Supabase

- [ ] Proyecto existe en Supabase
- [ ] Tabla `usuarios` creada
- [ ] `SUPABASE_URL` correcta en `.env`
- [ ] `SUPABASE_ANON_KEY` correcta en `.env`
- [ ] Row Level Security desactivado (o con policies)

### ✅ Peticiones HTTP

- [ ] URL correcta (`/api/usuarios`, no `/api/usuario`)
- [ ] Método correcto (GET, POST, PUT, DELETE)
- [ ] Header `Content-Type: application/json` (para POST/PUT)
- [ ] Body es JSON válido
- [ ] Todos los campos requeridos enviados

### ✅ Código

- [ ] Sin errores de sintaxis
- [ ] Todas las importaciones presentes
- [ ] Siempre envías una respuesta (`res.json()`, etc.)
- [ ] Manejo de errores con try-catch

---

## 🆘 Aún No Funciona?

### Pasos Finales:

1. **Lee el error completo** en la terminal (no solo el inicio)
2. **Copia el error** y búscalo en Google
3. **Revisa GitHub Issues** del proyecto
4. **Pregunta en comunidades**:
   - [Stack Overflow](https://stackoverflow.com)
   - [Supabase Discord](https://discord.supabase.com)
   - [Reddit r/node](https://reddit.com/r/node)

### Información Útil al Preguntar:

1. **Error completo** (stack trace)
2. **Código relevante**
3. **Qué intentaste**
4. **Versiones**:
   ```bash
   node --version
   npm --version
   ```
5. **Sistema operativo**

---

## 💡 Prevención de Errores

### Buenas Prácticas:

1. **Usa un linter** (ESLint)
2. **Valida inputs** siempre
3. **Maneja todos los errores** con try-catch
4. **No commitees .env** al repositorio
5. **Usa TypeScript** para proyectos grandes
6. **Escribe tests** para endpoints críticos
7. **Documenta tu código**
8. **Haz commits frecuentes** (fácil revertir)

---

## 📚 Recursos Adicionales

- [Node.js Docs](https://nodejs.org/docs)
- [Express.js Guide](https://expressjs.com/guide)
- [Supabase Docs](https://supabase.com/docs)
- [MDN HTTP Status Codes](https://developer.mozilla.org/es/docs/Web/HTTP/Status)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/node.js)

---

**¿Listo para seguir? → [README.md](README.md) para ver toda la documentación**
