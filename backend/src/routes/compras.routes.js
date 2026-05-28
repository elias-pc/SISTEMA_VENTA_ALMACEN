const express = require('express');
const comprasController = require('../controllers/compras.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', authMiddleware, comprasController.list);
router.get('/:id', authMiddleware, comprasController.getById);
router.post('/', authMiddleware, comprasController.create);

module.exports = router;
