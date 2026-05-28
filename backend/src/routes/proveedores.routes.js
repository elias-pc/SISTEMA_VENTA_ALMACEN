const express = require('express');
const proveedoresController = require('../controllers/proveedores.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', authMiddleware, proveedoresController.list);
router.get('/:id', authMiddleware, proveedoresController.getById);
router.post('/', authMiddleware, proveedoresController.create);
router.put('/:id', authMiddleware, proveedoresController.update);
router.delete('/:id', authMiddleware, proveedoresController.remove);

module.exports = router;
