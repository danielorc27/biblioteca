const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Función para generar JWT
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '24h' // El token expira en 24 horas
  });
};

// Controlador para registro de usuarios
const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validar que todos los campos estén presentes
    if (!username || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Todos los campos (username, email, password) son requeridos' 
      });
    }

    // Crear el nuevo usuario
    const newUser = await User.create({
      username,
      email,
      password // se encargará de hashearla
    });

    // Generar token JWT para el nuevo usuario
    const token = generateToken(newUser.id);

    // Responder con el token y datos del usuario (sin password)
    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      data: {
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email
        },
        token: token
      }
    });

  } catch (error) {
    console.error('Error en registro:', error);
    
    // Manejar errores de sequelize (ej: email duplicado)
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({
        success: false,
        message: 'El email o username ya está en uso'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Controlador para login de usuarios
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar campos
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email y password son requeridos'
      });
    }

    // Buscar usuario por email
    const user = await User.findOne({ where: { email } });
    
    // Verificar si usuario existe y password es correcto
    if (!user || !user.validPassword(password)) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }

    // Generar token JWT
    const token = generateToken(user.id);

    // Responder con token y datos del usuario
    res.json({
      success: true,
      message: 'Login exitoso',
      data: {
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        },
        token: token
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  register,
  login
};