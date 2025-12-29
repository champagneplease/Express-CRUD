# Simple API REST – Artists

API REST básica hecha con Node.js y Express.
Usa un archivo JSON como base de datos.

## Instalación

```bash
npm install
```

# Ejecución

```bash
npm run dev
o
node src/app.js

```
## Endpoints

La API expone los siguientes endpoints para gestionar artistas:

- **GET /**  
  Devuelve un mensaje de bienvenida.

- **GET /artists**  
  Retorna la lista completa de artistas.

- **GET /artists/:id**  
  Retorna un artista específico según su ID.

- **POST /artists**  
  Crea un nuevo artista.

- **PUT /artists/:id**  
  Actualiza la información de un artista existente.

- **DELETE /artists/:id**  
  Elimina un artista según su ID.
