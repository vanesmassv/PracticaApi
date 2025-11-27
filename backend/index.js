const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());          // habilita CORS para todo
app.use(express.json());  // para leer JSON del body

const weatherRoutes = require("./routes/weatherRoutes");

console.log("Cargando rutas de clima...");

// Desde donde comieza la ruta
app.use("/", weatherRoutes);



const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});
