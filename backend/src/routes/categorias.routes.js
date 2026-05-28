const express = require('express');
const categoriasController = require('../controllers/categorias.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', authMiddleware, categoriasController.list);
router.get('/:id', authMiddleware, categoriasController.getById);
router.post('/', authMiddleware, categoriasController.create);
router.put('/:id', authMiddleware, categoriasController.update);
router.delete('/:id', authMiddleware, categoriasController.remove);

module.exports = router;
