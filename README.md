variables are not configured, at the moment I intended to upload it to supabase, but it is a small project with a simple CRUD. 

# npm i

# npm start

# todos los usuarios
curl http://localhost:3001/api/usuarios

# POST crear usuario
curl -X POST http://localhost:3001/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Ana Silva","email":"ana@email.com","edad":27}'

# GET usuario por ID
curl http://localhost:3001/api/usuarios/1

# PUT actualizar usuario
curl -X PUT http://localhost:3001/api/usuarios/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Juan Carlos","email":"juancarlos@email.com","edad":26}'

# DELETE eliminar usuario
curl -X DELETE http://localhost:3001/api/usuarios/1
