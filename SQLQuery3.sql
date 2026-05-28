SELECT TABLE_NAME
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_TYPE = 'BASE TABLE';


-- =========================================
-- INSERTAR CLIENTES
-- =========================================

INSERT INTO clientes (
    nombre,
    documento,
    telefono,
    direccion,
    correo
)
VALUES
('Juan Perez', '12345678', '999111111', 'Lima', 'juan@gmail.com'),
('Maria Lopez', '23456789', '999222222', 'Arequipa', 'maria@gmail.com'),
('Carlos Ramos', '34567890', '999333333', 'Cusco', 'carlos@gmail.com'),
('Ana Torres', '45678901', '999444444', 'Piura', 'ana@gmail.com'),
('Luis Mendoza', '56789012', '999555555', 'Tacna', 'luis@gmail.com'),
('Rosa Flores', '67890123', '999666666', 'Puno', 'rosa@gmail.com'),
('Pedro Castillo', '78901234', '999777777', 'Ica', 'pedro@gmail.com'),
('Lucia Gomez', '89012345', '999888888', 'Trujillo', 'lucia@gmail.com'),
('Miguel Diaz', '90123456', '999999999', 'Chiclayo', 'miguel@gmail.com'),
('Sofia Ruiz', '11223344', '988777666', 'Huancayo', 'sofia@gmail.com');
GO

-- =========================================
-- INSERTAR PROVEEDORES
-- =========================================
