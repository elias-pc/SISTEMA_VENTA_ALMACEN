const { execute } = require('../database/query');

const listCategorias = async () => {
  const result = await execute('SELECT id, nombre, descripcion FROM dbo.categorias ORDER BY id');
  return result.recordset;
};

const getCategoriaById = async (id) => {
  const result = await execute('SELECT id, nombre, descripcion FROM dbo.categorias WHERE id = @id', [
    { name: 'id', value: id }
  ]);
  return result.recordset[0] || null;
};

const createCategoria = async ({ nombre, descripcion }) => {
  const result = await execute(
    'INSERT INTO dbo.categorias (nombre, descripcion) OUTPUT INSERTED.* VALUES (@nombre, @descripcion)',
    [
      { name: 'nombre', value: nombre },
      { name: 'descripcion', value: descripcion }
    ]
  );
  return result.recordset[0];
};

const updateCategoria = async (id, { nombre, descripcion }) => {
  const result = await execute(
    'UPDATE dbo.categorias SET nombre = @nombre, descripcion = @descripcion WHERE id = @id; SELECT * FROM dbo.categorias WHERE id = @id',
    [
      { name: 'nombre', value: nombre },
      { name: 'descripcion', value: descripcion },
      { name: 'id', value: id }
    ]
  );
  return result.recordset[0] || null;
};

const deleteCategoria = async (id) => {
  await execute('DELETE FROM dbo.categorias WHERE id = @id', [{ name: 'id', value: id }]);
};

module.exports = { listCategorias, getCategoriaById, createCategoria, updateCategoria, deleteCategoria };
