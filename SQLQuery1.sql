-- =========================================
-- CREAR BASE DE DATOS
-- =========================================

CREATE DATABASE sistema_tienda;
GO

USE sistema_tienda;
GO

-- =========================================
-- TABLA ROLES
-- =========================================

CREATE TABLE roles (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(50) NOT NULL UNIQUE,
    descripcion NVARCHAR(255),
    created_at DATETIME DEFAULT GETDATE()
);
GO

-- =========================================
-- TABLA USUARIOS
-- =========================================

CREATE TABLE usuarios (
    id INT IDENTITY(1,1) PRIMARY KEY,
    rol_id INT NOT NULL,
    nombre NVARCHAR(100) NOT NULL,
    email NVARCHAR(100) NOT NULL UNIQUE,
    password NVARCHAR(255) NOT NULL,
    estado BIT DEFAULT 1,
    created_at DATETIME DEFAULT GETDATE(),

    CONSTRAINT fk_usuario_rol
    FOREIGN KEY (rol_id)
    REFERENCES roles(id)
);
GO

-- =========================================
-- TABLA CATEGORIAS
-- =========================================

CREATE TABLE categorias (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL UNIQUE,
    descripcion NVARCHAR(MAX),
    estado BIT DEFAULT 1,
    created_at DATETIME DEFAULT GETDATE()
);
GO

-- =========================================
-- TABLA PRODUCTOS
-- =========================================

CREATE TABLE productos (
    id INT IDENTITY(1,1) PRIMARY KEY,
    categoria_id INT,
    codigo NVARCHAR(50) UNIQUE,
    nombre NVARCHAR(150) NOT NULL,
    descripcion NVARCHAR(MAX),
    precio_compra DECIMAL(10,2) NOT NULL,
    precio_venta DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    stock_minimo INT DEFAULT 5,
    imagen NVARCHAR(255),
    estado BIT DEFAULT 1,
    created_at DATETIME DEFAULT GETDATE(),

    CONSTRAINT fk_producto_categoria
    FOREIGN KEY (categoria_id)
    REFERENCES categorias(id)
);
GO

-- =========================================
-- TABLA CLIENTES
-- =========================================

CREATE TABLE clientes (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(150) NOT NULL,
    documento NVARCHAR(20),
    telefono NVARCHAR(20),
    direccion NVARCHAR(255),
    correo NVARCHAR(100),
    estado BIT DEFAULT 1,
    created_at DATETIME DEFAULT GETDATE()
);
GO

-- =========================================
-- TABLA PROVEEDORES
-- =========================================

CREATE TABLE proveedores (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(150) NOT NULL,
    ruc NVARCHAR(20),
    telefono NVARCHAR(20),
    direccion NVARCHAR(255),
    correo NVARCHAR(100),
    estado BIT DEFAULT 1,
    created_at DATETIME DEFAULT GETDATE()
);
GO

-- =========================================
-- TABLA COMPRAS
-- =========================================

CREATE TABLE compras (
    id INT IDENTITY(1,1) PRIMARY KEY,
    proveedor_id INT NOT NULL,
    usuario_id INT NOT NULL,

    subtotal DECIMAL(10,2) NOT NULL,
    impuesto DECIMAL(10,2) DEFAULT 0,
    total DECIMAL(10,2) NOT NULL,

    estado NVARCHAR(20) DEFAULT 'COMPLETADA',

    created_at DATETIME DEFAULT GETDATE(),

    CONSTRAINT fk_compra_proveedor
    FOREIGN KEY (proveedor_id)
    REFERENCES proveedores(id),

    CONSTRAINT fk_compra_usuario
    FOREIGN KEY (usuario_id)
    REFERENCES usuarios(id)
);
GO

-- =========================================
-- TABLA DETALLE COMPRAS
-- =========================================

CREATE TABLE detalle_compras (
    id INT IDENTITY(1,1) PRIMARY KEY,
    compra_id INT NOT NULL,
    producto_id INT NOT NULL,

    cantidad INT NOT NULL,
    costo DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,

    CONSTRAINT fk_detalle_compra
    FOREIGN KEY (compra_id)
    REFERENCES compras(id)
    ON DELETE CASCADE,

    CONSTRAINT fk_detalle_compra_producto
    FOREIGN KEY (producto_id)
    REFERENCES productos(id)
);
GO

-- =========================================
-- TABLA VENTAS
-- =========================================

CREATE TABLE ventas (
    id INT IDENTITY(1,1) PRIMARY KEY,

    cliente_id INT NULL,
    usuario_id INT NOT NULL,

    subtotal DECIMAL(10,2) NOT NULL,
    descuento DECIMAL(10,2) DEFAULT 0,
    impuesto DECIMAL(10,2) DEFAULT 0,
    total DECIMAL(10,2) NOT NULL,

    metodo_pago NVARCHAR(50) NOT NULL,

    estado NVARCHAR(20) DEFAULT 'COMPLETADA',

    created_at DATETIME DEFAULT GETDATE(),

    CONSTRAINT fk_venta_cliente
    FOREIGN KEY (cliente_id)
    REFERENCES clientes(id),

    CONSTRAINT fk_venta_usuario
    FOREIGN KEY (usuario_id)
    REFERENCES usuarios(id)
);
GO

-- =========================================
-- TABLA DETALLE VENTAS
-- =========================================

CREATE TABLE detalle_ventas (
    id INT IDENTITY(1,1) PRIMARY KEY,

    venta_id INT NOT NULL,
    producto_id INT NOT NULL,

    cantidad INT NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,

    CONSTRAINT fk_detalle_venta
    FOREIGN KEY (venta_id)
    REFERENCES ventas(id)
    ON DELETE CASCADE,

    CONSTRAINT fk_detalle_venta_producto
    FOREIGN KEY (producto_id)
    REFERENCES productos(id)
);
GO

-- =========================================
-- TABLA MOVIMIENTOS INVENTARIO
-- =========================================

CREATE TABLE movimientos_inventario (
    id INT IDENTITY(1,1) PRIMARY KEY,

    producto_id INT NOT NULL,
    usuario_id INT NOT NULL,

    tipo NVARCHAR(20) NOT NULL
    CHECK (tipo IN ('ENTRADA', 'SALIDA', 'AJUSTE')),

    cantidad INT NOT NULL,
    stock_anterior INT NOT NULL,
    stock_nuevo INT NOT NULL,

    motivo NVARCHAR(255),

    created_at DATETIME DEFAULT GETDATE(),

    CONSTRAINT fk_movimiento_producto
    FOREIGN KEY (producto_id)
    REFERENCES productos(id),

    CONSTRAINT fk_movimiento_usuario
    FOREIGN KEY (usuario_id)
    REFERENCES usuarios(id)
);
GO

-- =========================================
-- TABLA CAJAS
-- =========================================

CREATE TABLE cajas (
    id INT IDENTITY(1,1) PRIMARY KEY,

    usuario_id INT NOT NULL,

    monto_inicial DECIMAL(10,2) NOT NULL,
    monto_final DECIMAL(10,2),

    fecha_apertura DATETIME DEFAULT GETDATE(),
    fecha_cierre DATETIME NULL,

    estado NVARCHAR(20) DEFAULT 'ABIERTA'
    CHECK (estado IN ('ABIERTA', 'CERRADA')),

    CONSTRAINT fk_caja_usuario
    FOREIGN KEY (usuario_id)
    REFERENCES usuarios(id)
);
GO

-- =========================================
-- TABLA MOVIMIENTOS CAJA
-- =========================================

CREATE TABLE movimientos_caja (
    id INT IDENTITY(1,1) PRIMARY KEY,

    caja_id INT NOT NULL,

    tipo NVARCHAR(20) NOT NULL
    CHECK (tipo IN ('INGRESO', 'EGRESO')),

    descripcion NVARCHAR(255),
    monto DECIMAL(10,2) NOT NULL,

    created_at DATETIME DEFAULT GETDATE(),

    CONSTRAINT fk_movimiento_caja
    FOREIGN KEY (caja_id)
    REFERENCES cajas(id)
    ON DELETE CASCADE
);
GO

-- =========================================
-- INSERTAR ROLES
-- =========================================

INSERT INTO roles (nombre, descripcion)
VALUES
('ADMINISTRADOR', 'Acceso total al sistema'),
('CAJERO', 'Acceso al módulo de ventas'),
('ALMACEN', 'Acceso al inventario');
GO

-- =========================================
-- USUARIO ADMINISTRADOR
-- password: admin123
-- =========================================

INSERT INTO usuarios (
    rol_id,
    nombre,
    email,
    password
)
VALUES (
    1,
    'Administrador',
    'admin@tienda.com',
    '$2b$10$abcdefghijklmnopqrstuv'
);
GO

-- =========================================
-- CATEGORIAS INICIALES
-- =========================================

INSERT INTO categorias (nombre, descripcion)
VALUES
('Bebidas', 'Productos líquidos'),
('Snacks', 'Aperitivos'),
('Limpieza', 'Productos de limpieza'),
('Abarrotes', 'Productos básicos');
GO

-- =========================================
-- PRODUCTOS DEMO
-- =========================================

INSERT INTO productos (
    categoria_id,
    codigo,
    nombre,
    descripcion,
    precio_compra,
    precio_venta,
    stock
)
VALUES
(1, 'P001', 'Coca Cola 500ml', 'Gaseosa', 2.00, 3.50, 100),
(2, 'P002', 'Papas Lays', 'Snack salado', 1.50, 2.50, 50),
(4, 'P003', 'Arroz 1kg', 'Arroz superior', 3.00, 4.50, 80);
GO