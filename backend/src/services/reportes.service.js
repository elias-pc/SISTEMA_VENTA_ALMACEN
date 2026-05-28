const { execute } = require('../database/query');

const salesReport = async () => {
  const result = await execute(
    `SELECT CAST(v.created_at AS DATE) AS fecha, SUM(v.total) AS total_ventas, COUNT(v.id) AS ventas
     FROM dbo.ventas v
     GROUP BY CAST(v.created_at AS DATE)
     ORDER BY fecha DESC`
  );
  return result.recordset;
};

const inventoryReport = async () => {
  const result = await execute(
    `SELECT p.id, p.nombre, p.stock, p.stock_minimo, c.nombre AS categoria
     FROM dbo.productos p
     LEFT JOIN dbo.categorias c ON p.categoria_id = c.id
     ORDER BY p.stock ASC`
  );
  return result.recordset;
};

const cashReport = async () => {
  const result = await execute(
    `SELECT mc.tipo, mc.descripcion, mc.monto, mc.created_at, c.id AS caja_id, c.estado
     FROM dbo.movimientos_caja mc
     LEFT JOIN dbo.cajas c ON mc.caja_id = c.id
     ORDER BY mc.created_at DESC`
  );
  return result.recordset;
};

const lowStockReport = async () => {
  const result = await execute(
    `SELECT p.id, p.nombre, p.stock, p.stock_minimo, c.nombre AS categoria
     FROM dbo.productos p
     LEFT JOIN dbo.categorias c ON p.categoria_id = c.id
     WHERE p.stock <= p.stock_minimo
     ORDER BY p.stock ASC`
  );
  return result.recordset;
};

module.exports = { salesReport, inventoryReport, cashReport, lowStockReport };
