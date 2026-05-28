const express = require('express');
const clientesController = require('../controllers/clientes.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', authMiddleware, clientesController.list);
router.get('/:id', authMiddleware, clientesController.getById);
router.post('/', authMiddleware, clientesController.create);
router.put('/:id', authMiddleware, clientesController.update);
router.delete('/:id', authMiddleware, clientesController.remove);

module.exports = router;
