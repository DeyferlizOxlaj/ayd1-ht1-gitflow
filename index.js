const express = require("express");
const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.json({
    nombre: "Deyferliz Oxlaj",
    cancion_favorita: "Trapstorno - Redimi2"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
