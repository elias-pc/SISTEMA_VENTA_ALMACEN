const { execute } = require('../database/query');

const listProductos = async () => {
  const result = await execute(
    `SELECT p.id, p.codigo, p.nombre, p.descripcion, p.precio_compra, p.precio_venta, p.stock, p.stock_minimo, p.imagen, p.estado,
            c.nombre AS categoria_nombre
     FROM dbo.productos p
     LEFT JOIN dbo.categorias c ON p.categoria_id = c.id
     ORDER BY p.id`
  );
  return result.recordset;
};

const getProductoById = async (id) => {
  const result = await execute(
    `SELECT p.id, p.codigo, p.nombre, p.descripcion, p.precio_compra, p.precio_venta, p.stock, p.stock_minimo, p.imagen, p.estado,
            c.nombre AS categoria_nombre
     FROM dbo.productos p
     LEFT JOIN dbo.categorias c ON p.categoria_id = c.id
     WHERE p.id = @id`,
    [{ name: 'id', value: id }]
  );
  return result.recordset[0] || null;
};

const createProducto = async (payload) => {
  const result = await execute(
    `INSERT INTO dbo.productos (codigo, nombre, descripcion, categoria_id, precio_compra, precio_venta, stock, stock_minimo, imagen, estado)
     OUTPUT INSERTED.*
     VALUES (@codigo, @nombre, @descripcion, @categoria_id, @precio_compra, @precio_venta, @stock, @stock_minimo, @imagen, @estado)`,
    [
      { name: 'codigo', value: payload.codigo },
      { name: 'nombre', value: payload.nombre },
      { name: 'descripcion', value: payload.descripcion },
      { name: 'categoria_id', value: payload.categoria_id },
      { name: 'precio_compra', value: payload.precio_compra },
      { name: 'precio_venta', value: payload.precio_venta },
      { name: 'stock', value: payload.stock },
      { name: 'stock_minimo', value: payload.stock_minimo },
      { name: 'imagen', value: payload.imagen },
      { name: 'estado', value: payload.estado ?? 1 }
    ]
  );
  return result.recordset[0];
};

const updateProducto = async (id, payload) => {
  const result = await execute(
    `UPDATE dbo.productos SET codigo = @codigo, nombre = @nombre, descripcion = @descripcion, categoria_id = @categoria_id,
        precio_compra = @precio_compra, precio_venta = @precio_venta, stock = @stock, stock_minimo = @stock_minimo,
        imagen = @imagen, estado = @estado
     WHERE id = @id;
     SELECT * FROM dbo.productos WHERE id = @id`,
    [
      { name: 'id', value: id },
      { name: 'codigo', value: payload.codigo },
      { name: 'nombre', value: payload.nombre },
      { name: 'descripcion', value: payload.descripcion },
      { name: 'categoria_id', value: payload.categoria_id },
      { name: 'precio_compra', value: payload.precio_compra },
      { name: 'precio_venta', value: payload.precio_venta },
      { name: 'stock', value: payload.stock },
      { name: 'stock_minimo', value: payload.stock_minimo },
      { name: 'imagen', value: payload.imagen },
      { name: 'estado', value: payload.estado }
    ]
  );
  return result.recordset[0] || null;
};

const deleteProducto = async (id) => {
  await execute('DELETE FROM dbo.productos WHERE id = @id', [{ name: 'id', value: id }]);
};

module.exports = { listProductos, getProductoById, createProducto, updateProducto, deleteProducto };
