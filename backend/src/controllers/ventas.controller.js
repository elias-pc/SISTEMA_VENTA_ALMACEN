const ventasService = require('../services/ventas.service');

const list = async (req, res) => {
  try {
    const ventas = await ventasService.listVentas();
    res.json(ventas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const venta = await ventasService.getVentaById(parseInt(req.params.id, 10));
    if (!venta) {
      return res.status(404).json({ message: 'Venta no encontrada' });
    }
    res.json(venta);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const create = async (req, res) => {
  try {
    const venta = await ventasService.createVenta({
      ...req.body,
      usuario_id: req.user.id
    });
    res.status(201).json(venta);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { list, getById, create };
