const express = require('express');
const ventasController = require('../controllers/ventas.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', authMiddleware, ventasController.list);
router.post('/', authMiddleware, ventasController.create);
router.get('/:id', authMiddleware, ventasController.getById);

module.exports = router;
