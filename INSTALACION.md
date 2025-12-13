# 📥 Guía de Instalación - padd-backend

Esta guía te llevará paso a paso por todo el proceso de instalación y configuración del proyecto.

## 📋 Tabla de Contenidos

1. [Requisitos Previos](#requisitos-previos)
2. [Instalación de Herramientas](#instalación-de-herramientas)
3. [Configuración de Supabase](#configuración-de-supabase)
4. [Instalación del Proyecto](#instalación-del-proyecto)
5. [Configuración de Variables de Entorno](#configuración-de-variables-de-entorno)
6. [Ejecutar el Proyecto](#ejecutar-el-proyecto)
7. [Verificar que Todo Funciona](#verificar-que-todo-funciona)

---

## Requisitos Previos

Antes de comenzar, necesitas tener instalado:

### ✅ Checklist de Requisitos

- [ ] Computadora con Windows, macOS o Linux
- [ ] Conexión a internet
- [ ] Cuenta de email (para registrarte en Supabase)
- [ ] Editor de código (recomendado: VS Code)
- [ ] Terminal/Consola (viene con tu sistema operativo)

---

## Instalación de Herramientas

### 1. Instalar Node.js y npm

Node.js es esencial para ejecutar este proyecto. npm viene incluido automáticamente.

#### 🪟 Windows

1. Ve a [nodejs.org](https://nodejs.org/)
2. Descarga la versión **LTS** (Long Term Support)
3. Ejecuta el instalador
4. Acepta los términos y haz clic en "Next" hasta completar
5. Reinicia tu computadora

#### 🍎 macOS

**Opción A: Instalador oficial**
1. Ve a [nodejs.org](https://nodejs.org/)
2. Descarga la versión **LTS**
3. Abre el archivo `.pkg` y sigue las instrucciones

**Opción B: Usando Homebrew** (si ya lo tienes instalado)
```bash
brew install node
```

#### 🐧 Linux (Ubuntu/Debian)

```bash
# Actualizar repositorios
sudo apt update

# Instalar Node.js y npm
sudo apt install nodejs npm

# Verificar instalación
node --version
npm --version
```

#### ✅ Verificar Instalación

Abre tu terminal y ejecuta:

```bash
node --version
```
Deberías ver algo como: `v18.17.0` o similar

```bash
npm --version
```
Deberías ver algo como: `9.6.7` o similar

---

### 2. Instalar Git (Opcional pero Recomendado)

Git te permite clonar el proyecto y controlar versiones.

#### 🪟 Windows
1. Descarga desde [git-scm.com](https://git-scm.com/download/win)
2. Ejecuta el instalador con opciones por defecto

#### 🍎 macOS
```bash
brew install git
```
O descarga desde [git-scm.com](https://git-scm.com/download/mac)

#### 🐧 Linux
```bash
sudo apt install git
```

#### ✅ Verificar Instalación
```bash
git --version
```

---

### 3. Instalar un Editor de Código

Recomendamos **Visual Studio Code** (VS Code):

1. Ve a [code.visualstudio.com](https://code.visualstudio.com/)
2. Descarga para tu sistema operativo
3. Instala con opciones por defecto

#### Extensiones Recomendadas para VS Code:
- **ESLint** - Para detectar errores en JavaScript
- **Prettier** - Para formatear código automáticamente
- **JavaScript (ES6) code snippets** - Atajos de código útiles

---

## Configuración de Supabase

Supabase será nuestra base de datos en la nube.

### Paso 1: Crear Cuenta en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Haz clic en **"Start your project"**
3. Regístrate con:
   - GitHub (recomendado)
   - O tu correo electrónico

### Paso 2: Crear un Nuevo Proyecto

1. Una vez dentro, haz clic en **"New Project"**
2. Completa la información:
   - **Name**: `padd-backend` (o el nombre que prefieras)
   - **Database Password**: Crea una contraseña segura ⚠️ **¡GUÁRDALA!**
   - **Region**: Selecciona la más cercana a ti (ej: South America)
   - **Pricing Plan**: Selecciona **Free** (gratis)
3. Haz clic en **"Create new project"**
4. Espera 1-2 minutos mientras se configura

### Paso 3: Crear la Tabla de Usuarios

1. En el menú lateral, ve a **"Table Editor"**
2. Haz clic en **"Create a new table"**
3. Configura así:
   - **Name**: `usuarios`
   - **Description**: "Tabla de usuarios del sistema"
   - **Enable Row Level Security (RLS)**: ❌ **Desactívalo por ahora** (para simplificar)

4. Agrega las siguientes columnas:

| Nombre | Tipo | Configuración |
|--------|------|---------------|
| `id` | `int8` | ✅ Is Identity, ✅ Primary Key |
| `nombre` | `text` | (dejar por defecto) |
| `email` | `text` | (dejar por defecto) |
| `edad` | `int4` | (dejar por defecto) |

5. Haz clic en **"Save"**

### Paso 4: Obtener las Credenciales

Necesitas dos valores importantes:

#### A) SUPABASE_URL

1. Ve a **"Project Settings"** (⚙️ en el menú lateral)
2. Haz clic en **"API"**
3. Copia el valor de **"Project URL"**
   - Se verá algo como: `https://abc123xyz.supabase.co`

#### B) SUPABASE_ANON_KEY

1. En la misma página de API
2. Busca **"Project API keys"**
3. Copia la clave **"anon"** / **"public"**
   - Es un texto largo que empieza con `eyJ...`

⚠️ **IMPORTANTE**: Guarda estos valores en un lugar seguro. Los necesitarás en el siguiente paso.

---

## Instalación del Proyecto

### Opción A: Clonar con Git (Recomendado)

Si tienes Git instalado:

```bash
# Navega a donde quieras guardar el proyecto
cd ~/Documentos  # o la carpeta que prefieras

# Clona el repositorio
git clone <URL_DEL_REPOSITORIO>

# Entra al directorio
cd padd-backend
```

### Opción B: Descargar ZIP

1. Descarga el proyecto como ZIP
2. Extrae el archivo en una carpeta
3. Abre la terminal en esa carpeta

### Instalar Dependencias

Una vez dentro de la carpeta del proyecto:

```bash
# Instalar todas las dependencias del proyecto
npm install
```

Este comando:
- Lee el archivo `package.json`
- Descarga todas las librerías necesarias
- Las guarda en la carpeta `node_modules`
- Puede tomar 1-2 minutos

Verás un montón de texto corriendo. Al final deberías ver algo como:

```
added 130 packages, and audited 131 packages in 45s
```

---

## Configuración de Variables de Entorno

Las variables de entorno guardan información sensible (contraseñas, claves API) que no debe compartirse públicamente.

### Paso 1: Crear el Archivo `.env`

En la raíz del proyecto (donde está `package.json`), crea un archivo llamado `.env`

#### Desde VS Code:
1. Abre el proyecto en VS Code
2. Clic derecho en el panel lateral → "New File"
3. Nombra el archivo: `.env`

#### Desde Terminal:
```bash
# macOS/Linux
touch .env

# Windows
type nul > .env
```

### Paso 2: Completar el Archivo `.env`

Abre el archivo `.env` y pega esto (⚠️ **reemplaza con tus valores reales**):

```env
# Puerto donde correrá el servidor
PORT=3001

# Entorno de desarrollo
NODE_ENV=development

# URL de tu proyecto en Supabase
SUPABASE_URL=https://TU_PROYECTO.supabase.co

# Clave anon/public de Supabase
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# URL de la base de datos (Opcional, no se usa actualmente)
DATABASE_URL=postgresql://postgres:[TU_PASSWORD]@db.TU_PROYECTO.supabase.co:5432/postgres
```

**¿Dónde obtener cada valor?**

- `PORT`: Puedes dejarlo en `3001`
- `NODE_ENV`: Deja `development`
- `SUPABASE_URL`: Lo copiaste en el paso anterior
- `SUPABASE_ANON_KEY`: Lo copiaste en el paso anterior
- `DATABASE_URL`: (Opcional) En Supabase → Settings → Database → Connection String

### Paso 3: Verificar que el Archivo `.env` Está en `.gitignore`

El archivo `.gitignore` debe contener la línea `.env` para que tus secretos no se suban a GitHub.

Abre `.gitignore` y verifica que incluya:
```
.env
```

Si no existe, agrégalo.

---

## Ejecutar el Proyecto

¡Ya casi! Ahora vamos a correr el servidor.

### Modo Desarrollo (Recomendado para Aprender)

Este modo reinicia automáticamente el servidor cuando cambias código:

```bash
npm run dev
```

Deberías ver:

```
[nodemon] 3.0.1
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,mjs,json
[nodemon] starting `node src/index.js`
Servidor corriendo en http://localhost:3001
```

### Modo Producción

Para ejecutar sin auto-reinicio:

```bash
npm start
```

### ⚠️ Posibles Problemas

#### Error: "Cannot find module..."
```bash
# Reinstala las dependencias
rm -rf node_modules
npm install
```

#### Error: "Port 3001 is already in use"
Otro programa está usando ese puerto. Opciones:
1. Cambia el `PORT` en tu `.env` a otro número (ej: `3002`)
2. O cierra el programa que usa el puerto 3001

#### Error: "Missing environment variables"
Verifica que tu archivo `.env`:
- Esté en la raíz del proyecto
- Tenga las variables correctas
- No tenga espacios extras

---

## Verificar que Todo Funciona

### Prueba 1: Servidor Corriendo

Si ves este mensaje, el servidor está funcionando:
```
Servidor corriendo en http://localhost:3001
```

### Prueba 2: Hacer una Petición GET

Abre tu navegador y ve a:
```
http://localhost:3001/api/usuarios
```

Deberías ver:
```json
[]
```

Esto es correcto! Es un array vacío porque no hay usuarios todavía.

### Prueba 3: Crear un Usuario (desde Terminal)

Abre una **nueva terminal** (deja la otra corriendo) y ejecuta:

```bash
curl -X POST http://localhost:3001/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Ana Silva","email":"ana@email.com","edad":27}'
```

**En Windows (PowerShell):**
```powershell
Invoke-WebRequest -Uri http://localhost:3001/api/usuarios -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"nombre":"Ana Silva","email":"ana@email.com","edad":27}'
```

Deberías recibir una respuesta con el usuario creado:
```json
{
  "id": 1,
  "nombre": "Ana Silva",
  "email": "ana@email.com",
  "edad": 27
}
```

### Prueba 4: Verificar en Supabase

1. Ve a tu proyecto en Supabase
2. Abre **"Table Editor"**
3. Selecciona la tabla **"usuarios"**
4. Deberías ver el usuario "Ana Silva" que acabas de crear

### Prueba 5: Usar Postman (Opcional pero Recomendado)

[Postman](https://www.postman.com/downloads/) es una herramienta visual para probar APIs.

1. Descarga e instala Postman
2. Crea una nueva petición:
   - Método: `GET`
   - URL: `http://localhost:3001/api/usuarios`
3. Haz clic en **"Send"**
4. Deberías ver el usuario en la respuesta

---

## 🎉 ¡Instalación Completa!

Si llegaste hasta aquí y todas las pruebas funcionaron, ¡felicidades! Tu entorno está completamente configurado.

### ✅ Checklist Final

- [x] Node.js y npm instalados
- [x] Proyecto descargado
- [x] Dependencias instaladas (`node_modules`)
- [x] Archivo `.env` configurado
- [x] Tabla `usuarios` creada en Supabase
- [x] Servidor corriendo sin errores
- [x] Peticiones funcionando correctamente

---

## 📚 Siguientes Pasos

Ahora que tienes todo funcionando:

1. **[Arquitectura](ARQUITECTURA.md)** - Entiende cómo está estructurado el proyecto
2. **[API Referencia](API_REFERENCIA.md)** - Aprende todos los endpoints disponibles
3. **[Código Explicado](CODIGO_EXPLICADO.md)** - Walkthrough del código línea por línea

---

## 💡 Consejos

### Para Desarrollar

1. **Siempre usa `npm run dev`** durante desarrollo
2. **Mantén la terminal visible** para ver errores
3. **Usa `console.log()`** para debuggear
4. **Revisa Supabase Dashboard** para ver los datos

### Comandos Útiles

```bash
# Detener el servidor
Ctrl + C  (en la terminal donde corre)

# Reiniciar manualmente en modo dev
rs  (mientras corre nodemon)

# Ver todos los scripts disponibles
npm run
```

### Estructura de Archivos Importante

```
padd-backend/
├── .env                 ← TUS SECRETOS (nunca compartir)
├── package.json         ← Configuración del proyecto
├── node_modules/        ← Dependencias (no editar)
└── src/
    ├── index.js         ← Código principal del servidor
    └── config/
        └── supabase.js  ← Configuración de Supabase
```

---

## 🆘 Solución de Problemas Comunes

### El servidor no inicia

1. Verifica que npm install terminó sin errores
2. Revisa que el archivo `.env` existe y está completo
3. Comprueba que no hay otro proceso en el puerto 3001

### "Cannot connect to Supabase"

1. Verifica tu conexión a internet
2. Revisa que `SUPABASE_URL` y `SUPABASE_ANON_KEY` sean correctos
3. Asegúrate de que no haya espacios extras en el `.env`

### Las peticiones devuelven error 500

1. Verifica que la tabla `usuarios` existe en Supabase
2. Comprueba que RLS (Row Level Security) esté desactivado
3. Revisa la terminal del servidor para ver el error específico

### Más ayuda

Consulta [SOLUCION_PROBLEMAS.md](SOLUCION_PROBLEMAS.md) para una lista completa de errores y soluciones.

---

**¡Listo para empezar a explorar el código! →  [ARQUITECTURA.md](ARQUITECTURA.md)**
