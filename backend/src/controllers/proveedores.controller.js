const proveedoresService = require('../services/proveedores.service');

const list = async (req, res) => {
  try {
    const proveedores = await proveedoresService.listProveedores();
    res.json(proveedores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const proveedor = await proveedoresService.getProveedorById(parseInt(req.params.id, 10));
    if (!proveedor) {
      return res.status(404).json({ message: 'Proveedor no encontrado' });
    }
    res.json(proveedor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const create = async (req, res) => {
  try {
    const proveedor = await proveedoresService.createProveedor(req.body);
    res.status(201).json(proveedor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const update = async (req, res) => {
  try {
    const proveedor = await proveedoresService.updateProveedor(parseInt(req.params.id, 10), req.body);
    if (!proveedor) {
      return res.status(404).json({ message: 'Proveedor no encontrado' });
    }
    res.json(proveedor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const remove = async (req, res) => {
  try {
    await proveedoresService.deleteProveedor(parseInt(req.params.id, 10));
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { list, getById, create, update, remove };
