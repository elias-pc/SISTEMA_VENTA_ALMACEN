const express = require('express');
const inventarioController = require('../controllers/inventario.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', authMiddleware, inventarioController.list);
router.post('/ajustar', authMiddleware, inventarioController.adjust);

module.exports = router;
