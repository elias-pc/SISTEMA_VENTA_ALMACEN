const express = require('express');
const usuariosController = require('../controllers/usuarios.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', authMiddleware, usuariosController.list);
router.get('/:id', authMiddleware, usuariosController.getById);
router.post('/', authMiddleware, usuariosController.create);
router.put('/:id', authMiddleware, usuariosController.update);
router.delete('/:id', authMiddleware, usuariosController.remove);

module.exports = router;
