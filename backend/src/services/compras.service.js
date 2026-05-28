const { execute } = require('../database/query');

const listCompras = async () => {
  const result = await execute(
    `SELECT c.id, c.subtotal, c.impuesto, c.total, c.created_at,
            p.nombre AS proveedor, u.nombre AS usuario
     FROM dbo.compras c
     LEFT JOIN dbo.proveedores p ON c.proveedor_id = p.id
     LEFT JOIN dbo.usuarios u ON c.usuario_id = u.id
     ORDER BY c.created_at DESC`
  );
  return result.recordset;
};

const getCompraById = async (id) => {
  const compra = await execute(
    `SELECT c.id, c.subtotal, c.impuesto, c.total, c.created_at,
            p.nombre AS proveedor, u.nombre AS usuario
     FROM dbo.compras c
     LEFT JOIN dbo.proveedores p ON c.proveedor_id = p.id
     LEFT JOIN dbo.usuarios u ON c.usuario_id = u.id
     WHERE c.id = @id`,
    [{ name: 'id', value: id }]
  );

  if (!compra.recordset.length) return null;
  const detalles = await execute(
    `SELECT dc.id, dc.producto_id, p.nombre AS producto, dc.cantidad, dc.costo, dc.subtotal
     FROM dbo.detalle_compras dc
     LEFT JOIN dbo.productos p ON dc.producto_id = p.id
     WHERE dc.compra_id = @id`,
    [{ name: 'id', value: id }]
  );

  return { ...compra.recordset[0], detalles: detalles.recordset };
};

const createCompra = async ({ proveedor_id, usuario_id, subtotal, impuesto, total, items }) => {
  const compraResult = await execute(
    `INSERT INTO dbo.compras (proveedor_id, usuario_id, subtotal, impuesto, total)
     OUTPUT INSERTED.* VALUES (@proveedor_id, @usuario_id, @subtotal, @impuesto, @total)`,
    [
      { name: 'proveedor_id', value: proveedor_id },
      { name: 'usuario_id', value: usuario_id },
      { name: 'subtotal', value: subtotal },
      { name: 'impuesto', value: impuesto },
      { name: 'total', value: total }
    ]
  );

  const compra = compraResult.recordset[0];
  for (const item of items) {
    await execute(
      `INSERT INTO dbo.detalle_compras (compra_id, producto_id, cantidad, costo, subtotal)
       VALUES (@compra_id, @producto_id, @cantidad, @costo, @subtotal)`,
      [
        { name: 'compra_id', value: compra.id },
        { name: 'producto_id', value: item.producto_id },
        { name: 'cantidad', value: item.cantidad },
        { name: 'costo', value: item.costo },
        { name: 'subtotal', value: item.subtotal }
      ]
    );
    await execute(
      `UPDATE dbo.productos SET stock = stock + @cantidad WHERE id = @producto_id`,
      [
        { name: 'cantidad', value: item.cantidad },
        { name: 'producto_id', value: item.producto_id }
      ]
    );
  }

  return getCompraById(compra.id);
};

module.exports = { listCompras, getCompraById, createCompra };
