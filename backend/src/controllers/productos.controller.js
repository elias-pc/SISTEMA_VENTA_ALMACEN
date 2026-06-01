const productosService = require('../services/productos.service');

const list = async (req, res) => {
  try {
    const productos = await productosService.listProductos();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const producto = await productosService.getProductoById(parseInt(req.params.id, 10));
    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json(producto);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const create = async (req, res) => {
  try {
    if (!req.body || !req.body.nombre || !req.body.nombre.toString().trim()) {
      return res.status(400).json({ message: 'El nombre del producto es obligatorio' });
    }
    if (!req.body.categoria_id) {
      return res.status(400).json({ message: 'La categoría del producto es obligatoria' });
    }

    const producto = await productosService.createProducto(req.body);
    res.status(201).json(producto);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const update = async (req, res) => {
  try {
    const producto = await productosService.updateProducto(parseInt(req.params.id, 10), req.body);
    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json(producto);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const remove = async (req, res) => {
  try {
    await productosService.deleteProducto(parseInt(req.params.id, 10));
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { list, getById, create, update, remove };
