const express = require("express");
const bodyParser = require("body-parser");
const { readData, writeData } = require("./utils");

const app = express();
const port = 3000;

app.use(bodyParser.json());

// ROUTES //
app.get("/", (req, res) => {
  res.send("Bienvenido a una simple 'API REST'! ");
});

app.get("/artists", (req, res) => {
  const data = readData();
  res.json(data.artists);
});

app.get("/artists/:id", (req, res) => {
  const data = readData();
  const id = parseInt(req.params.id);
  const artist = data.artists.find((artist) => artist.id === id);
  res.json(artist);
});

app.post("/artists", (req, res) => {
  const data = readData();
  const body = req.body;
  if (!body.name) {
    return res.status(400).json({ error: "name es requerido" });
  }
  const newArtist = {
    id: data.artists.length + 1,
    ...body,
  };
  data.artists.push(newArtist);
  writeData(data);
  res.json(newArtist);
});

app.put("/artists/:id", (req, res) => {
  const data = readData();
  const body = req.body;
  const id = parseInt(req.params.id);
  const artistIndex = data.artists.findIndex((artist) => artist.id === id);
  data.artists[artistIndex] = [...data.artists[artistIndex], ...body];
  writeData(data);
  res.json({ message: "Artist updated successful" });
});

app.delete("/artists/:id", (req, res) => {
  const data = readData();
  const id = parseInt(req.params.id);
  const artistIndex = data.artists.findIndex((artist) => artist.id === id);
  data.artists.splice(artistIndex, 1);
  writeData(data);
  res.json({ message: "Artist removed successful " });
});

// SERVER //
app.listen(port, () => {
  console.log(`Servidor levantado en el puerto: ${port}`);
});
