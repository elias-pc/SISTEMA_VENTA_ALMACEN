const express = require('express');
const cajaController = require('../controllers/caja.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', authMiddleware, cajaController.status);
router.post('/movimiento', authMiddleware, cajaController.record);
router.post('/apertura', authMiddleware, cajaController.open);
router.post('/cierre/:id', authMiddleware, cajaController.close);

module.exports = router;
