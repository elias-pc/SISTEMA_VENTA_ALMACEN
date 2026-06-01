const bcrypt = require('bcryptjs');
const { execute } = require('./query');

const statements = [
  `IF OBJECT_ID('dbo.roles', 'U') IS NULL
   CREATE TABLE dbo.roles (
     id INT IDENTITY(1,1) PRIMARY KEY,
     nombre NVARCHAR(50) NOT NULL,
     descripcion NVARCHAR(255) NULL
   )`,

  `IF OBJECT_ID('dbo.usuarios', 'U') IS NULL
   CREATE TABLE dbo.usuarios (
     id INT IDENTITY(1,1) PRIMARY KEY,
     nombre NVARCHAR(100) NOT NULL,
     email NVARCHAR(150) NOT NULL UNIQUE,
     password NVARCHAR(255) NOT NULL,
     rol_id INT NULL,
     estado BIT NOT NULL DEFAULT 1,
     created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
     CONSTRAINT FK_usuarios_roles FOREIGN KEY (rol_id) REFERENCES dbo.roles(id)
   )`,

  `IF OBJECT_ID('dbo.categorias', 'U') IS NULL
   CREATE TABLE dbo.categorias (
     id INT IDENTITY(1,1) PRIMARY KEY,
     nombre NVARCHAR(100) NOT NULL,
     descripcion NVARCHAR(255) NULL
   )`,

  `IF OBJECT_ID('dbo.productos', 'U') IS NULL
   CREATE TABLE dbo.productos (
     id INT IDENTITY(1,1) PRIMARY KEY,
     codigo NVARCHAR(50) NULL,
     nombre NVARCHAR(150) NOT NULL,
     descripcion NVARCHAR(255) NULL,
     categoria_id INT NULL,
     precio_compra DECIMAL(18,2) NOT NULL DEFAULT 0,
     precio_venta DECIMAL(18,2) NOT NULL DEFAULT 0,
     stock INT NOT NULL DEFAULT 0,
     stock_minimo INT NOT NULL DEFAULT 0,
     imagen NVARCHAR(255) NULL,
     estado BIT NOT NULL DEFAULT 1,
     CONSTRAINT FK_productos_categorias FOREIGN KEY (categoria_id) REFERENCES dbo.categorias(id)
   )`,

  `IF OBJECT_ID('dbo.clientes', 'U') IS NULL
   CREATE TABLE dbo.clientes (
     id INT IDENTITY(1,1) PRIMARY KEY,
     nombre NVARCHAR(150) NOT NULL,
     documento NVARCHAR(50) NULL,
     telefono NVARCHAR(50) NULL,
     direccion NVARCHAR(255) NULL,
     correo NVARCHAR(150) NULL,
     estado BIT NOT NULL DEFAULT 1
   )`,

  `IF OBJECT_ID('dbo.proveedores', 'U') IS NULL
   CREATE TABLE dbo.proveedores (
     id INT IDENTITY(1,1) PRIMARY KEY,
     nombre NVARCHAR(150) NOT NULL,
     ruc NVARCHAR(20) NULL,
     telefono NVARCHAR(50) NULL,
     direccion NVARCHAR(255) NULL,
     correo NVARCHAR(150) NULL,
     rubro NVARCHAR(150) NULL,
     estado BIT NOT NULL DEFAULT 1
   )`,

  `IF OBJECT_ID('dbo.ventas', 'U') IS NULL
   CREATE TABLE dbo.ventas (
     id INT IDENTITY(1,1) PRIMARY KEY,
     cliente_id INT NULL,
     usuario_id INT NULL,
     subtotal DECIMAL(18,2) NOT NULL DEFAULT 0,
     descuento DECIMAL(18,2) NOT NULL DEFAULT 0,
     impuesto DECIMAL(18,2) NOT NULL DEFAULT 0,
     total DECIMAL(18,2) NOT NULL DEFAULT 0,
     metodo_pago NVARCHAR(50) NOT NULL,
     estado NVARCHAR(50) NOT NULL DEFAULT 'COMPLETADA',
     created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
     CONSTRAINT FK_ventas_clientes FOREIGN KEY (cliente_id) REFERENCES dbo.clientes(id),
     CONSTRAINT FK_ventas_usuarios FOREIGN KEY (usuario_id) REFERENCES dbo.usuarios(id)
   )`,

  `IF OBJECT_ID('dbo.detalle_ventas', 'U') IS NULL
   CREATE TABLE dbo.detalle_ventas (
     id INT IDENTITY(1,1) PRIMARY KEY,
     venta_id INT NOT NULL,
     producto_id INT NOT NULL,
     cantidad INT NOT NULL,
     precio DECIMAL(18,2) NOT NULL,
     subtotal DECIMAL(18,2) NOT NULL,
     CONSTRAINT FK_detalle_ventas_ventas FOREIGN KEY (venta_id) REFERENCES dbo.ventas(id),
     CONSTRAINT FK_detalle_ventas_productos FOREIGN KEY (producto_id) REFERENCES dbo.productos(id)
   )`,

  `IF OBJECT_ID('dbo.compras', 'U') IS NULL
   CREATE TABLE dbo.compras (
     id INT IDENTITY(1,1) PRIMARY KEY,
     proveedor_id INT NULL,
     usuario_id INT NULL,
     subtotal DECIMAL(18,2) NOT NULL DEFAULT 0,
     impuesto DECIMAL(18,2) NOT NULL DEFAULT 0,
     total DECIMAL(18,2) NOT NULL DEFAULT 0,
     created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
     CONSTRAINT FK_compras_proveedores FOREIGN KEY (proveedor_id) REFERENCES dbo.proveedores(id),
     CONSTRAINT FK_compras_usuarios FOREIGN KEY (usuario_id) REFERENCES dbo.usuarios(id)
   )`,

  `IF OBJECT_ID('dbo.detalle_compras', 'U') IS NULL
   CREATE TABLE dbo.detalle_compras (
     id INT IDENTITY(1,1) PRIMARY KEY,
     compra_id INT NOT NULL,
     producto_id INT NOT NULL,
     cantidad INT NOT NULL,
     costo DECIMAL(18,2) NOT NULL,
     subtotal DECIMAL(18,2) NOT NULL,
     CONSTRAINT FK_detalle_compras_compras FOREIGN KEY (compra_id) REFERENCES dbo.compras(id),
     CONSTRAINT FK_detalle_compras_productos FOREIGN KEY (producto_id) REFERENCES dbo.productos(id)
   )`,

  `IF OBJECT_ID('dbo.movimientos_inventario', 'U') IS NULL
   CREATE TABLE dbo.movimientos_inventario (
     id INT IDENTITY(1,1) PRIMARY KEY,
     producto_id INT NOT NULL,
     tipo NVARCHAR(50) NOT NULL,
     cantidad INT NOT NULL,
     stock_anterior INT NOT NULL,
     stock_nuevo INT NOT NULL,
     motivo NVARCHAR(255) NULL,
     usuario_id INT NULL,
     created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
     CONSTRAINT FK_movimientos_inventario_productos FOREIGN KEY (producto_id) REFERENCES dbo.productos(id),
     CONSTRAINT FK_movimientos_inventario_usuarios FOREIGN KEY (usuario_id) REFERENCES dbo.usuarios(id)
   )`,

  `IF OBJECT_ID('dbo.cajas', 'U') IS NULL
   CREATE TABLE dbo.cajas (
     id INT IDENTITY(1,1) PRIMARY KEY,
     usuario_id INT NULL,
     monto_inicial DECIMAL(18,2) NOT NULL DEFAULT 0,
     monto_final DECIMAL(18,2) NULL,
     fecha_apertura DATETIME2 NOT NULL DEFAULT GETDATE(),
     fecha_cierre DATETIME2 NULL,
     estado NVARCHAR(50) NOT NULL DEFAULT 'ABIERTA',
     CONSTRAINT FK_cajas_usuarios FOREIGN KEY (usuario_id) REFERENCES dbo.usuarios(id)
   )`,

  `IF OBJECT_ID('dbo.movimientos_caja', 'U') IS NULL
   CREATE TABLE dbo.movimientos_caja (
     id INT IDENTITY(1,1) PRIMARY KEY,
     caja_id INT NOT NULL,
     tipo NVARCHAR(50) NOT NULL,
     descripcion NVARCHAR(255) NULL,
     monto DECIMAL(18,2) NOT NULL,
     created_at DATETIME2 NOT NULL DEFAULT GETDATE(),
     CONSTRAINT FK_movimientos_caja_cajas FOREIGN KEY (caja_id) REFERENCES dbo.cajas(id)
   )`
];

const initializeDatabase = async () => {
  for (const statement of statements) {
    try {
      await execute(statement);
    } catch (error) {
      console.error('Error al inicializar tabla:', error.message || error);
    }
  }

  try {
    await execute(`IF NOT EXISTS (SELECT 1 FROM dbo.roles WHERE nombre = 'Administrador') INSERT INTO dbo.roles (nombre, descripcion) VALUES ('Administrador', 'Rol con todos los permisos')`);
    await execute(`IF NOT EXISTS (SELECT 1 FROM dbo.roles WHERE nombre = 'Cajero') INSERT INTO dbo.roles (nombre, descripcion) VALUES ('Cajero', 'Rol para operaciones de caja y ventas')`);
    await execute(`IF NOT EXISTS (SELECT 1 FROM dbo.roles WHERE nombre = 'Almacen') INSERT INTO dbo.roles (nombre, descripcion) VALUES ('Almacen', 'Rol para gestión de inventario y productos')`);
    await execute(`IF NOT EXISTS (SELECT 1 FROM dbo.categorias WHERE nombre = 'Fruta') INSERT INTO dbo.categorias (nombre, descripcion) VALUES ('Fruta', 'Categoría de frutas')`);
    await execute(`IF NOT EXISTS (SELECT 1 FROM dbo.categorias WHERE nombre = 'Verduras') INSERT INTO dbo.categorias (nombre, descripcion) VALUES ('Verduras', 'Categoría de verduras')`);
  } catch (error) {
    console.error('Error al insertar roles iniciales:', error.message || error);
  }

  try {
    const passwordHash = await bcrypt.hash('admin123', 10);
    await execute(`
      IF NOT EXISTS (SELECT 1 FROM dbo.usuarios WHERE email = 'admin@tienda.com')
      INSERT INTO dbo.usuarios (nombre, email, password, rol_id, estado)
      VALUES ('Administrador', 'admin@tienda.com', @password, (SELECT id FROM dbo.roles WHERE nombre = 'Administrador'), 1)
    `, [
      { name: 'password', value: passwordHash }
    ]);
  } catch (error) {
    console.error('Error al insertar usuario administrador inicial:', error.message || error);
  }
};

module.exports = { initializeDatabase };
