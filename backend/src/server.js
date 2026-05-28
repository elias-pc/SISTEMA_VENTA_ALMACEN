require('dotenv').config();

const app = require('./app');
const { initializeDatabase } = require('./database/init');
const { poolPromise } = require('./config/db');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  const pool = await poolPromise;
  if (!pool) {
    console.warn('No se pudo conectar a SQL Server. Revisa las variables de entorno y el estado del servidor.');
  } else {
    await initializeDatabase();
  }

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
};

startServer();
