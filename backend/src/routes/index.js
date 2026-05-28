const express = require('express');
const authRoutes = require('./auth.routes');
const productosRoutes = require('./productos.routes');
const categoriasRoutes = require('./categorias.routes');
const inventarioRoutes = require('./inventario.routes');
const ventasRoutes = require('./ventas.routes');
const cajaRoutes = require('./caja.routes');
const reportesRoutes = require('./reportes.routes');
const comprasRoutes = require('./compras.routes');
const clientesRoutes = require('./clientes.routes');
const proveedoresRoutes = require('./proveedores.routes');
const usuariosRoutes = require('./usuarios.routes');
const rolesRoutes = require('./roles.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/productos', productosRoutes);
router.use('/categorias', categoriasRoutes);
router.use('/inventario', inventarioRoutes);
router.use('/ventas', ventasRoutes);
router.use('/compras', comprasRoutes);
router.use('/clientes', clientesRoutes);
router.use('/proveedores', proveedoresRoutes);
router.use('/usuarios', usuariosRoutes);
router.use('/roles', rolesRoutes);
router.use('/caja', cajaRoutes);
router.use('/reportes', reportesRoutes);

module.exports = router;
