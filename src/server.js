const express = require('express');
const cors = require('cors');
const mongoose = require("mongoose");
require('dotenv').config();
const connectDB = require('./db');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const app = express();
app.use(cors());
app.use(express.json());

// conectar Mongo
connectDB();

// rutas
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

// ruta de prueba
app.get("/", (req, res) => {
  res.send("🚀 API funcionando correctamente en CYMTecnology_API");
});

// swagger docs
const swaggerDoc = YAML.load('./src/docs/openapi.yaml');
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));
