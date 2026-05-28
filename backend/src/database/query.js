const { poolPromise } = require('../config/db');

const execute = async (queryText, params = []) => {
  const pool = await poolPromise;
  if (!pool) {
    throw new Error('No hay conexión a la base de datos');
  }

  const request = pool.request();
  params.forEach(({ name, type, value }) => {
    if (type) {
      request.input(name, type, value);
    } else {
      request.input(name, value);
    }
  });

  return request.query(queryText);
};

module.exports = { execute };
