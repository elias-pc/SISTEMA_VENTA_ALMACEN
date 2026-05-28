const bcrypt = require('bcryptjs');
const { execute } = require('../database/query');

const findUserByEmail = async (email) => {
  const result = await execute('SELECT * FROM dbo.usuarios WHERE email = @email', [
    { name: 'email', value: email }
  ]);
  return result.recordset[0] || null;
};

const findUserById = async (id) => {
  const result = await execute('SELECT u.*, r.nombre AS rol_nombre FROM dbo.usuarios u LEFT JOIN dbo.roles r ON u.rol_id = r.id WHERE u.id = @id', [
    { name: 'id', value: id }
  ]);
  return result.recordset[0] || null;
};

const listUsers = async () => {
  const result = await execute(`SELECT u.id, u.nombre, u.email, u.estado, u.created_at, r.nombre AS rol FROM dbo.usuarios u LEFT JOIN dbo.roles r ON u.rol_id = r.id ORDER BY u.id`);
  return result.recordset;
};

const createUser = async ({ nombre, email, password, rol_id, estado = 1 }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await execute(
    `INSERT INTO dbo.usuarios (nombre, email, password, rol_id, estado) OUTPUT INSERTED.* VALUES (@nombre, @email, @password, @rol_id, @estado)`,
    [
      { name: 'nombre', value: nombre },
      { name: 'email', value: email },
      { name: 'password', value: hashedPassword },
      { name: 'rol_id', value: rol_id },
      { name: 'estado', value: estado }
    ]
  );
  return result.recordset[0];
};

const validateUser = async ({ email, password }) => {
  const user = await findUserByEmail(email);
  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.password);
  return isMatch ? user : null;
};

const updateUser = async (id, { nombre, email, rol_id, estado }) => {
  const result = await execute(
    `UPDATE dbo.usuarios SET nombre = @nombre, email = @email, rol_id = @rol_id, estado = @estado WHERE id = @id; SELECT * FROM dbo.usuarios WHERE id = @id`,
    [
      { name: 'nombre', value: nombre },
      { name: 'email', value: email },
      { name: 'rol_id', value: rol_id },
      { name: 'estado', value: estado },
      { name: 'id', value: id }
    ]
  );
  return result.recordset[0] || null;
};

const deleteUser = async (id) => {
  await execute('DELETE FROM dbo.usuarios WHERE id = @id', [{ name: 'id', value: id }]);
};

module.exports = { findUserByEmail, findUserById, listUsers, createUser, validateUser, updateUser, deleteUser };
