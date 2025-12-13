# 🚀 padd-backend

API REST simple para gestión de usuarios construida con **Node.js**, **Express.js** y **Supabase**.

Proyecto ideal para **aprender desarrollo backend** y entender conceptos de APIs REST, bases de datos y arquitectura cliente-servidor.

---

## 📚 Documentación Completa para Principiantes

Este proyecto incluye documentación exhaustiva diseñada específicamente para personas que están aprendiendo programación:

### 🎓 Guías de Aprendizaje

1. **[Guía para Principiantes](GUIA_PRINCIPIANTE.md)** ⭐ **EMPIEZA AQUÍ**
   - ¿Qué es este proyecto y para qué sirve?
   - Conceptos básicos explicados (API, REST, backend, etc.)
   - Tecnologías utilizadas con analogías simples
   - Glosario completo de términos técnicos

2. **[Instalación Paso a Paso](INSTALACION.md)**
   - Requisitos previos
   - Instalación de herramientas (Node.js, npm, etc.)
   - Configuración de Supabase
   - Verificación y pruebas

3. **[Arquitectura del Proyecto](ARQUITECTURA.md)**
   - Estructura de carpetas explicada
   - Flujo completo de una petición HTTP
   - Diagramas visuales
   - Componentes principales

### 📖 Referencias Técnicas

4. **[API Referencia](API_REFERENCIA.md)**
   - Documentación completa de todos los endpoints
   - Ejemplos con curl, JavaScript, Python
   - Códigos de estado HTTP
   - Manejo de errores

5. **[Código Explicado](CODIGO_EXPLICADO.md)**
   - Walkthrough línea por línea del código
   - Explicación de conceptos clave (async/await, destructuring, etc.)
   - Patrones comunes
   - Ejemplos detallados

### 🛠️ Guías Prácticas

6. **[Tareas Comunes](TAREAS_COMUNES.md)**
   - Cómo agregar un nuevo campo
   - Cómo crear nuevos endpoints
   - Agregar validación de datos
   - Implementar búsqueda y paginación
   - Agregar autenticación básica

7. **[Solución de Problemas](SOLUCION_PROBLEMAS.md)**
   - Errores comunes y sus soluciones
   - Checklist de verificación
   - Tips de debugging
   - Recursos adicionales

---

## ⚡ Inicio Rápido

### Requisitos Previos

- **Node.js** 14+ ([Descargar](https://nodejs.org))
- **npm** (viene con Node.js)
- Cuenta en **Supabase** ([Registrarse gratis](https://supabase.com))

### Instalación

```bash
# 1. Clonar o descargar el proyecto
cd padd-backend

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
# Crea un archivo .env con:
PORT=3001
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_ANON_KEY=tu-clave-anon

# 4. Crear tabla en Supabase (ver INSTALACION.md para detalles)

# 5. Iniciar servidor
npm start
# o para desarrollo con auto-reload:
npm run dev
```

El servidor estará corriendo en `http://localhost:3001`

**📖 Para instrucciones detalladas:** [INSTALACION.md](INSTALACION.md)

---

## 🔌 Endpoints Disponibles

### Base URL: `http://localhost:3001`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/usuarios` | Obtener todos los usuarios |
| GET | `/api/usuarios/:id` | Obtener un usuario por ID |
| POST | `/api/usuarios` | Crear un nuevo usuario |
| PUT | `/api/usuarios/:id` | Actualizar un usuario |
| DELETE | `/api/usuarios/:id` | Eliminar un usuario |

### Ejemplos de Uso

#### Obtener todos los usuarios
```bash
curl http://localhost:3001/api/usuarios
```

#### Crear un nuevo usuario
```bash
curl -X POST http://localhost:3001/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Ana Silva","email":"ana@email.com","edad":27}'
```

#### Obtener usuario por ID
```bash
curl http://localhost:3001/api/usuarios/1
```

#### Actualizar usuario
```bash
curl -X PUT http://localhost:3001/api/usuarios/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Juan Carlos","email":"juancarlos@email.com","edad":26}'
```

#### Eliminar usuario
```bash
curl -X DELETE http://localhost:3001/api/usuarios/1
```

**📖 Documentación completa de la API:** [API_REFERENCIA.md](API_REFERENCIA.md)

---

## 🏗️ Tecnologías Utilizadas

- **[Node.js](https://nodejs.org)** - Entorno de ejecución JavaScript
- **[Express.js](https://expressjs.com)** - Framework web minimalista
- **[Supabase](https://supabase.com)** - Base de datos PostgreSQL en la nube
- **[CORS](https://github.com/expressjs/cors)** - Middleware para Cross-Origin Resource Sharing
- **[dotenv](https://github.com/motdotla/dotenv)** - Manejo de variables de entorno

**📖 Explicación detallada de cada tecnología:** [GUIA_PRINCIPIANTE.md](GUIA_PRINCIPIANTE.md#tecnologías-utilizadas)

---

## 📁 Estructura del Proyecto

```
padd-backend/
├── src/
│   ├── index.js              # ⭐ Archivo principal (servidor + rutas)
│   └── config/
│       └── supabase.js       # Configuración de conexión a Supabase
├── .env                      # Variables de entorno (NO compartir)
├── .gitignore               # Archivos ignorados por Git
├── package.json             # Dependencias y scripts
└── README.md                # Este archivo

Documentación/
├── GUIA_PRINCIPIANTE.md     # ⭐ Empieza aquí
├── INSTALACION.md
├── ARQUITECTURA.md
├── API_REFERENCIA.md
├── CODIGO_EXPLICADO.md
├── TAREAS_COMUNES.md
└── SOLUCION_PROBLEMAS.md
```

**📖 Explicación detallada de cada archivo:** [ARQUITECTURA.md](ARQUITECTURA.md)

---

## 🎓 Para Principiantes

### ¿Nuevo en Programación?

Este proyecto está diseñado para ser educativo. Si es tu primera vez con desarrollo backend:

1. **Empieza con:** [GUIA_PRINCIPIANTE.md](GUIA_PRINCIPIANTE.md)
2. **Instala el proyecto:** [INSTALACION.md](INSTALACION.md)
3. **Entiende la arquitectura:** [ARQUITECTURA.md](ARQUITECTURA.md)
4. **Estudia el código:** [CODIGO_EXPLICADO.md](CODIGO_EXPLICADO.md)
5. **Practica modificándolo:** [TAREAS_COMUNES.md](TAREAS_COMUNES.md)

### Conceptos que Aprenderás

- ✅ Qué es una API REST y cómo funciona
- ✅ Operaciones CRUD (Create, Read, Update, Delete)
- ✅ Cómo funciona un servidor HTTP
- ✅ Conexión a bases de datos
- ✅ Manejo de peticiones y respuestas JSON
- ✅ Async/await y programación asíncrona
- ✅ Variables de entorno y configuración
- ✅ Middleware y flujo de peticiones
- ✅ Manejo de errores

---

## 🛠️ Scripts Disponibles

```bash
# Iniciar en modo producción
npm start

# Iniciar en modo desarrollo (auto-reload con nodemon)
npm run dev
```

---

## 🗄️ Base de Datos

### Esquema de la Tabla `usuarios`

```sql
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  email TEXT NOT NULL,
  edad INTEGER NOT NULL
);
```

**📖 Cómo crear esta tabla:** [INSTALACION.md - Configuración de Supabase](INSTALACION.md#configuración-de-supabase)

---

## 🔒 Seguridad

⚠️ **Este proyecto es solo para aprendizaje.** Para producción necesitarías:

- [ ] Autenticación y autorización
- [ ] Validación de inputs
- [ ] Rate limiting
- [ ] CORS configurado específicamente
- [ ] Variables de entorno seguras
- [ ] HTTPS
- [ ] Sanitización de datos
- [ ] Logging y monitoreo

**📖 Mejoras de seguridad:** [TAREAS_COMUNES.md](TAREAS_COMUNES.md)

---

## 🐛 Solución de Problemas

Si encuentras algún error:

1. **Revisa:** [SOLUCION_PROBLEMAS.md](SOLUCION_PROBLEMAS.md)
2. **Verifica:** El servidor está corriendo y Supabase configurado
3. **Consulta:** Los logs en la terminal
4. **Busca:** El error en Google o Stack Overflow

### Errores Comunes

- **"Port already in use"** → Otro proceso usa el puerto 3001
- **"Cannot find module"** → Ejecuta `npm install`
- **"Invalid API key"** → Verifica `SUPABASE_ANON_KEY` en `.env`
- **"Failed to fetch"** → Verifica conexión a internet y URL de Supabase

**📖 Lista completa de errores y soluciones:** [SOLUCION_PROBLEMAS.md](SOLUCION_PROBLEMAS.md)

---

## 🚀 Próximos Pasos / Mejoras Posibles

Ideas para extender este proyecto:

- [ ] Agregar autenticación con JWT o Supabase Auth
- [ ] Implementar validación con `express-validator`
- [ ] Agregar paginación a los endpoints
- [ ] Crear endpoint de búsqueda
- [ ] Agregar más entidades (posts, comentarios, etc.)
- [ ] Implementar tests con Jest
- [ ] Documentar API con Swagger/OpenAPI
- [ ] Agregar logging con Winston o Morgan
- [ ] Dockerizar la aplicación
- [ ] Deploy a Heroku, Vercel o Railway

**📖 Guías paso a paso para estas mejoras:** [TAREAS_COMUNES.md](TAREAS_COMUNES.md)

---

## 📝 Licencia

Este es un proyecto educativo. Úsalo libremente para aprender.

---

## 🤝 Contribuciones

Si encuentras errores en la documentación o tienes sugerencias para mejorarla para principiantes, ¡son bienvenidas!

---

## 📚 Recursos Adicionales

### Documentación Oficial

- [Node.js Documentation](https://nodejs.org/docs)
- [Express.js Guide](https://expressjs.com/guide)
- [Supabase Documentation](https://supabase.com/docs)
- [JavaScript MDN](https://developer.mozilla.org/es/docs/Web/JavaScript)

### Tutoriales Recomendados

- [Curso de Node.js (español)](https://www.youtube.com/results?search_query=curso+nodejs+español)
- [Express.js para principiantes](https://expressjs.com/en/starter/installing.html)
- [Supabase Tutorial](https://supabase.com/docs/guides/getting-started)

### Comunidades

- [Stack Overflow](https://stackoverflow.com/questions/tagged/node.js)
- [Reddit r/node](https://reddit.com/r/node)
- [Supabase Discord](https://discord.supabase.com)

---

## ⭐ Agradecimientos

Proyecto creado como material educativo para aprender desarrollo backend con Node.js.

---

**¿Listo para empezar? → [GUIA_PRINCIPIANTE.md](GUIA_PRINCIPIANTE.md)**
