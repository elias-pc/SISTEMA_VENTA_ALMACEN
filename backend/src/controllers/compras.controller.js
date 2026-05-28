const comprasService = require('../services/compras.service');

const list = async (req, res) => {
  try {
    const compras = await comprasService.listCompras();
    res.json(compras);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const compra = await comprasService.getCompraById(parseInt(req.params.id, 10));
    if (!compra) {
      return res.status(404).json({ message: 'Compra no encontrada' });
    }
    res.json(compra);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const create = async (req, res) => {
  try {
    const compra = await comprasService.createCompra({
      ...req.body,
      usuario_id: req.user.id
    });
    res.status(201).json(compra);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { list, getById, create };
