cat << 'EOF' > index.js
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({
    nombre: "Deyferliz Oxlaj",
    cancion_favorita: "Tu Canción Favorita"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
EOF