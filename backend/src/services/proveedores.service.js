const { execute } = require('../database/query');

const listProveedores = async () => {
  const result = await execute('SELECT id, nombre, ruc, telefono, direccion, correo, rubro, estado FROM dbo.proveedores ORDER BY id');
  return result.recordset;
};

const getProveedorById = async (id) => {
  const result = await execute('SELECT * FROM dbo.proveedores WHERE id = @id', [{ name: 'id', value: id }]);
  return result.recordset[0] || null;
};

const createProveedor = async ({ nombre, ruc, telefono, direccion, correo, rubro = null, estado = 1 }) => {
  const result = await execute(
    `INSERT INTO dbo.proveedores (nombre, ruc, telefono, direccion, correo, rubro, estado)
     OUTPUT INSERTED.* VALUES (@nombre, @ruc, @telefono, @direccion, @correo, @rubro, @estado)`,
    [
      { name: 'nombre', value: nombre },
      { name: 'ruc', value: ruc },
      { name: 'telefono', value: telefono },
      { name: 'direccion', value: direccion },
      { name: 'correo', value: correo },
      { name: 'rubro', value: rubro },
      { name: 'estado', value: estado }
    ]
  );
  return result.recordset[0];
};

const updateProveedor = async (id, payload) => {
  const result = await execute(
    `UPDATE dbo.proveedores SET nombre = @nombre, ruc = @ruc, telefono = @telefono,
        direccion = @direccion, correo = @correo, rubro = @rubro, estado = @estado
     WHERE id = @id;
     SELECT * FROM dbo.proveedores WHERE id = @id`,
    [
      { name: 'id', value: id },
      { name: 'nombre', value: payload.nombre },
      { name: 'ruc', value: payload.ruc },
      { name: 'telefono', value: payload.telefono },
      { name: 'direccion', value: payload.direccion },
      { name: 'correo', value: payload.correo },
      { name: 'rubro', value: payload.rubro },
      { name: 'estado', value: payload.estado }
    ]
  );
  return result.recordset[0] || null;
};

const deleteProveedor = async (id) => {
  await execute('DELETE FROM dbo.proveedores WHERE id = @id', [{ name: 'id', value: id }]);
};

module.exports = { listProveedores, getProveedorById, createProveedor, updateProveedor, deleteProveedor };
