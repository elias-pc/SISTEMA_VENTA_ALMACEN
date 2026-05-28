const { execute } = require('../database/query');

const listClientes = async () => {
  const result = await execute('SELECT id, nombre, documento, telefono, direccion, correo, estado FROM dbo.clientes ORDER BY id');
  return result.recordset;
};

const getClienteById = async (id) => {
  const result = await execute('SELECT * FROM dbo.clientes WHERE id = @id', [{ name: 'id', value: id }]);
  return result.recordset[0] || null;
};

const createCliente = async ({ nombre, documento, telefono, direccion, correo, estado = 1 }) => {
  const result = await execute(
    `INSERT INTO dbo.clientes (nombre, documento, telefono, direccion, correo, estado)
     OUTPUT INSERTED.* VALUES (@nombre, @documento, @telefono, @direccion, @correo, @estado)`,
    [
      { name: 'nombre', value: nombre },
      { name: 'documento', value: documento },
      { name: 'telefono', value: telefono },
      { name: 'direccion', value: direccion },
      { name: 'correo', value: correo },
      { name: 'estado', value: estado }
    ]
  );
  return result.recordset[0];
};

const updateCliente = async (id, payload) => {
  const result = await execute(
    `UPDATE dbo.clientes SET nombre = @nombre, documento = @documento, telefono = @telefono,
        direccion = @direccion, correo = @correo, estado = @estado
     WHERE id = @id;
     SELECT * FROM dbo.clientes WHERE id = @id`,
    [
      { name: 'id', value: id },
      { name: 'nombre', value: payload.nombre },
      { name: 'documento', value: payload.documento },
      { name: 'telefono', value: payload.telefono },
      { name: 'direccion', value: payload.direccion },
      { name: 'correo', value: payload.correo },
      { name: 'estado', value: payload.estado }
    ]
  );
  return result.recordset[0] || null;
};

const deleteCliente = async (id) => {
  await execute('DELETE FROM dbo.clientes WHERE id = @id', [{ name: 'id', value: id }]);
};

module.exports = { listClientes, getClienteById, createCliente, updateCliente, deleteCliente };
