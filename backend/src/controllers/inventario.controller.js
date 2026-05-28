const inventarioService = require('../services/inventario.service');

const list = async (req, res) => {
  try {
    const movimientos = await inventarioService.listInventario();
    res.json(movimientos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const adjust = async (req, res) => {
  try {
    const movimiento = await inventarioService.adjustInventario({
      ...req.body,
      usuario_id: req.user.id
    });
    res.status(201).json(movimiento);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { list, adjust };
