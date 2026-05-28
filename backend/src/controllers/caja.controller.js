const cajaService = require('../services/caja.service');

const status = async (req, res) => {
  try {
    const cajas = await cajaService.getCajaStatus();
    res.json(cajas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const record = async (req, res) => {
  try {
    const movimiento = await cajaService.createCajaMovimiento(req.body);
    res.status(201).json(movimiento);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const open = async (req, res) => {
  try {
    const caja = await cajaService.openCaja({
      usuario_id: req.user.id,
      monto_inicial: req.body.monto_inicial
    });
    res.status(201).json(caja);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const close = async (req, res) => {
  try {
    const caja = await cajaService.closeCaja(parseInt(req.params.id, 10), req.body.monto_final);
    if (!caja) {
      return res.status(404).json({ message: 'Caja no encontrada' });
    }
    res.json(caja);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { status, record, open, close };
