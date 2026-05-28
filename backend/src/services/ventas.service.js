const { execute } = require('../database/query');

const listVentas = async () => {
  const result = await execute(
    `SELECT v.id, v.subtotal, v.descuento, v.impuesto, v.total, v.metodo_pago, v.estado, v.created_at,
            c.nombre AS cliente, u.nombre AS usuario
     FROM dbo.ventas v
     LEFT JOIN dbo.clientes c ON v.cliente_id = c.id
     LEFT JOIN dbo.usuarios u ON v.usuario_id = u.id
     ORDER BY v.created_at DESC`
  );
  return result.recordset;
};

const getVentaById = async (id) => {
  const venta = await execute(
    `SELECT v.id, v.subtotal, v.descuento, v.impuesto, v.total, v.metodo_pago, v.estado, v.created_at,
            c.nombre AS cliente, u.nombre AS usuario
     FROM dbo.ventas v
     LEFT JOIN dbo.clientes c ON v.cliente_id = c.id
     LEFT JOIN dbo.usuarios u ON v.usuario_id = u.id
     WHERE v.id = @id`,
    [{ name: 'id', value: id }]
  );

  if (!venta.recordset.length) return null;
  const detalles = await execute(
    `SELECT dv.id, dv.producto_id, p.nombre AS producto, dv.cantidad, dv.precio, dv.subtotal
     FROM dbo.detalle_ventas dv
     LEFT JOIN dbo.productos p ON dv.producto_id = p.id
     WHERE dv.venta_id = @id`,
    [{ name: 'id', value: id }]
  );

  return { ...venta.recordset[0], detalles: detalles.recordset };
};

const createVenta = async ({ cliente_id, usuario_id, subtotal, descuento, impuesto, total, metodo_pago, estado, items }) => {
  const ventaResult = await execute(
    `INSERT INTO dbo.ventas (cliente_id, usuario_id, subtotal, descuento, impuesto, total, metodo_pago, estado)
     OUTPUT INSERTED.* VALUES (@cliente_id, @usuario_id, @subtotal, @descuento, @impuesto, @total, @metodo_pago, @estado)`,
    [
      { name: 'cliente_id', value: cliente_id },
      { name: 'usuario_id', value: usuario_id },
      { name: 'subtotal', value: subtotal },
      { name: 'descuento', value: descuento },
      { name: 'impuesto', value: impuesto },
      { name: 'total', value: total },
      { name: 'metodo_pago', value: metodo_pago },
      { name: 'estado', value: estado ?? 'COMPLETADA' }
    ]
  );

  const venta = ventaResult.recordset[0];
  for (const item of items) {
    await execute(
      `INSERT INTO dbo.detalle_ventas (venta_id, producto_id, cantidad, precio, subtotal)
       VALUES (@venta_id, @producto_id, @cantidad, @precio, @subtotal)`,
      [
        { name: 'venta_id', value: venta.id },
        { name: 'producto_id', value: item.producto_id },
        { name: 'cantidad', value: item.cantidad },
        { name: 'precio', value: item.precio },
        { name: 'subtotal', value: item.subtotal }
      ]
    );
    await execute(
      `UPDATE dbo.productos SET stock = stock - @cantidad WHERE id = @producto_id`,
      [
        { name: 'cantidad', value: item.cantidad },
        { name: 'producto_id', value: item.producto_id }
      ]
    );
  }

  return getVentaById(venta.id);
};

module.exports = { listVentas, getVentaById, createVenta };
