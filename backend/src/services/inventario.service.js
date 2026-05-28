const { execute } = require('../database/query');

const listInventario = async () => {
  const result = await execute(
    `SELECT mi.id, mi.tipo, mi.cantidad, mi.stock_anterior, mi.stock_nuevo, mi.motivo, mi.created_at,
            p.nombre AS producto, u.nombre AS usuario
     FROM dbo.movimientos_inventario mi
     LEFT JOIN dbo.productos p ON mi.producto_id = p.id
     LEFT JOIN dbo.usuarios u ON mi.usuario_id = u.id
     ORDER BY mi.created_at DESC`
  );
  return result.recordset;
};

const adjustInventario = async ({ producto_id, tipo, cantidad, motivo, usuario_id }) => {
  const productResult = await execute('SELECT stock FROM dbo.productos WHERE id = @id', [{ name: 'id', value: producto_id }]);
  const producto = productResult.recordset[0];
  if (!producto) {
    throw new Error('Producto no encontrado');
  }

  const previousStock = producto.stock;
  const newStock = tipo === 'SALIDA' ? previousStock - cantidad : previousStock + cantidad;
  if (newStock < 0) {
    throw new Error('Stock insuficiente para la operación');
  }

  await execute('UPDATE dbo.productos SET stock = @stock WHERE id = @id', [
    { name: 'stock', value: newStock },
    { name: 'id', value: producto_id }
  ]);

  const result = await execute(
    `INSERT INTO dbo.movimientos_inventario (producto_id, tipo, cantidad, stock_anterior, stock_nuevo, motivo, usuario_id)
     OUTPUT INSERTED.* VALUES (@producto_id, @tipo, @cantidad, @stock_anterior, @stock_nuevo, @motivo, @usuario_id)`,
    [
      { name: 'producto_id', value: producto_id },
      { name: 'tipo', value: tipo },
      { name: 'cantidad', value: cantidad },
      { name: 'stock_anterior', value: previousStock },
      { name: 'stock_nuevo', value: newStock },
      { name: 'motivo', value: motivo },
      { name: 'usuario_id', value: usuario_id }
    ]
  );

  return result.recordset[0];
};

module.exports = { listInventario, adjustInventario };
