// ============================================
// 1. IMPORTAR DEPENDENCIAS
// ============================================
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ============================================
// 2. MIDDLEWARES
// ============================================

// FRONTEND_URL puede tener varias URLs separadas por coma
// Ej: https://mi-app.vercel.app,http://localhost:5173
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map(url => url.trim().replace(/\/$/, ''));

app.use(cors({
  origin: (origin, callback) => {
    // Permitir requests sin origin (curl, monitores de uptime, Postman)
    // Si el origen no está en la lista, no se manda el header y el navegador bloquea
    callback(null, !origin || allowedOrigins.includes(origin));
  },
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware de logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ============================================
// 3. CONECTAR A MONGODB
// ============================================

if (!process.env.MONGODB_URI) {
  console.error('❌ Falta la variable de entorno MONGODB_URI');
  process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 10000
})
  .then(() => {
    console.log('✅ Conectado exitosamente a MongoDB');
    console.log(`📊 Base de datos: ${mongoose.connection.name}`);
  })
  .catch((error) => {
    console.error('❌ Error conectando a MongoDB:', error.message);
    process.exit(1);
  });

// ============================================
// 4. RUTA DE PRUEBA (HOME)
// ============================================

app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 Servidor Pokemon Learning API funcionando',
    version: '1.0.0',
    endpoints: {
      search: 'GET /api/pokemon/search?query=char',
      details: 'GET /api/pokemon/:name',
      byType: 'GET /api/pokemon/type/:type',
      all: 'GET /api/pokemon',
      random: 'GET /api/pokemon/random',
      health: 'GET /health'
    }
  });
});

// ============================================
// 4.1 HEALTH CHECK (para monitores de uptime)
// ============================================

/**
 * GET /health
 * Lo usa UptimeRobot (o similar) para pegarle cada 5 minutos
 * y que Render no duerma el servidor. También hace ping a Atlas.
 */
app.get('/health', async (req, res) => {
  try {
    await mongoose.connection.db.admin().ping();
    res.json({ status: 'ok', db: 'connected', uptime: Math.round(process.uptime()) });
  } catch (error) {
    res.status(503).json({ status: 'error', db: 'disconnected' });
  }
});

// ============================================
// 5. IMPORTAR Y USAR RUTAS DE POKÉMON
// ============================================

const pokemonRoutes = require('./routes/pokemonRoutes');

// Todas las rutas que empiecen con /api/pokemon
// serán manejadas por pokemonRoutes
app.use('/api/pokemon', pokemonRoutes);

// ============================================
// 6. MANEJO DE RUTAS NO ENCONTRADAS (404)
// ============================================

app.use((req, res) => {
  res.status(404).json({ 
    error: 'Ruta no encontrada',
    path: req.url,
    message: 'La ruta que buscas no existe en esta API'
  });
});

// ============================================
// 7. INICIAR EL SERVIDOR
// ============================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📝 Entorno: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 Orígenes permitidos: ${allowedOrigins.join(', ')}`);
});