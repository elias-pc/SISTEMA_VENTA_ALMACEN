const express = require('express');
const productosController = require('../controllers/productos.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', authMiddleware, productosController.list);
router.get('/:id', authMiddleware, productosController.getById);
router.post('/', authMiddleware, productosController.create);
router.put('/:id', authMiddleware, productosController.update);
router.delete('/:id', authMiddleware, productosController.remove);

module.exports = router;
