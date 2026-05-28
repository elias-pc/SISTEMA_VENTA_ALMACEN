const usuariosService = require('../services/usuarios.service');
const { createToken } = require('../utils/jwt');

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await usuariosService.validateUser({ email, password });
    if (!user) {
      return res.status(401).json({ message: 'Usuario o contraseña inválidos' });
    }

    const token = createToken({ id: user.id, email: user.email, rol_id: user.rol_id });
    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const register = async (req, res) => {
  try {
    const { nombre, email, password, rol_id } = req.body;
    const existing = await usuariosService.findUserByEmail(email);
    if (existing) {
      return res.status(400).json({ message: 'El usuario ya existe' });
    }

    await usuariosService.createUser({ nombre, email, password, rol_id });
    res.status(201).json({ message: 'Usuario creado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const logout = (req, res) => {
  res.json({ message: 'Sesión cerrada' });
};

const profile = async (req, res) => {
  try {
    const user = await usuariosService.findUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { login, register, logout, profile };
