const { execute } = require('../database/query');

const listRoles = async () => {
  const result = await execute('SELECT id, nombre, descripcion FROM dbo.roles ORDER BY id');
  return result.recordset;
};

module.exports = { listRoles };
