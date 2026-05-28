const { execute } = require('../database/query');

const getCajaStatus = async () => {
  const result = await execute(
    `SELECT c.id, c.monto_inicial, c.monto_final, c.fecha_apertura, c.fecha_cierre, c.estado, u.nombre AS usuario
     FROM dbo.cajas c
     LEFT JOIN dbo.usuarios u ON c.usuario_id = u.id
     ORDER BY c.fecha_apertura DESC`
  );
  return result.recordset;
};

const createCajaMovimiento = async ({ caja_id, tipo, descripcion, monto }) => {
  const result = await execute(
    `INSERT INTO dbo.movimientos_caja (caja_id, tipo, descripcion, monto)
     OUTPUT INSERTED.* VALUES (@caja_id, @tipo, @descripcion, @monto)`,
    [
      { name: 'caja_id', value: caja_id },
      { name: 'tipo', value: tipo },
      { name: 'descripcion', value: descripcion },
      { name: 'monto', value: monto }
    ]
  );
  return result.recordset[0];
};

const openCaja = async ({ usuario_id, monto_inicial }) => {
  const result = await execute(
    `INSERT INTO dbo.cajas (usuario_id, monto_inicial, estado)
     OUTPUT INSERTED.* VALUES (@usuario_id, @monto_inicial, 'ABIERTA')`,
    [
      { name: 'usuario_id', value: usuario_id },
      { name: 'monto_inicial', value: monto_inicial }
    ]
  );
  return result.recordset[0];
};

const closeCaja = async (id, monto_final) => {
  const result = await execute(
    `UPDATE dbo.cajas SET monto_final = @monto_final, fecha_cierre = GETDATE(), estado = 'CERRADA'
     WHERE id = @id;
     SELECT * FROM dbo.cajas WHERE id = @id`,
    [
      { name: 'monto_final', value: monto_final },
      { name: 'id', value: id }
    ]
  );
  return result.recordset[0] || null;
};

module.exports = { getCajaStatus, createCajaMovimiento, openCaja, closeCaja };
