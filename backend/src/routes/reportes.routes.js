const express = require('express');
const reportesController = require('../controllers/reportes.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/ventas', authMiddleware, reportesController.salesReport);
router.get('/inventario', authMiddleware, reportesController.inventoryReport);
router.get('/caja', authMiddleware, reportesController.cashReport);
router.get('/stock-bajo', authMiddleware, reportesController.lowStockReport);

module.exports = router;
