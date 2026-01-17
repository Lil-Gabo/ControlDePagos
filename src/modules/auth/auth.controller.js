const authService = require('./auth.service');
const { successResponse, errorResponse } = require('../../utils/response.util');

class AuthController {
  async register(req, res) {
    try {
      const { email, password, nombre } = req.body;

      // Validación de entrada
      if (!email || !password || !nombre) {
        return errorResponse(
          res,
          'Email, contraseña y nombre son requeridos',
          400
        );
      }

      // Validación básica de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return errorResponse(
          res,
          'Formato de email inválido',
          400
        );
      }

      // Validación de contraseña
      if (password.length < 6) {
        return errorResponse(
          res,
          'La contraseña debe tener al menos 6 caracteres',
          400
        );
      }

      const result = await authService.register(email, password, nombre);

      return successResponse(
        res,
        result,
        'Usuario registrado exitosamente',
        201
      );
    } catch (error) {
      console.error('Register error:', error);
      
      // Manejo específico de errores conocidos
      if (error.message.includes('duplicate') || error.message.includes('exists')) {
        return errorResponse(
          res,
          'El email ya está registrado',
          409
        );
      }
      
      return errorResponse(
        res,
        error.message || 'Error al registrar usuario',
        400
      );
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      // Validación de entrada
      if (!email || !password) {
        return errorResponse(
          res,
          'Email y contraseña son requeridos',
          400
        );
      }

      const result = await authService.login(email, password);

      return successResponse(
        res,
        result,
        'Inicio de sesión exitoso'
      );
    } catch (error) {
      console.error('Login error:', error);
      
      // Manejo específico de errores de autenticación
      if (error.message.includes('Invalid') || error.message.includes('incorrect')) {
        return errorResponse(
          res,
          'Credenciales inválidas',
          401
        );
      }
      
      return errorResponse(
        res,
        error.message || 'Error al iniciar sesión',
        401
      );
    }
  }

  async logout(req, res) {
    try {
      // Validación de token
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return errorResponse(
          res,
          'Token de autorización requerido',
          401
        );
      }

      const token = authHeader.substring(7);
      
      // Validar que el token no esté vacío
      if (!token) {
        return errorResponse(
          res,
          'Token inválido',
          401
        );
      }
      
      await authService.logout(token);

      return successResponse(
        res,
        null,
        'Sesión cerrada exitosamente'
      );
    } catch (error) {
      console.error('Logout error:', error);
      
      // Manejo específico de errores de token
      if (error.message.includes('token') || error.message.includes('expired')) {
        return errorResponse(
          res,
          'Token inválido o expirado',
          401
        );
      }
      
      return errorResponse(
        res,
        error.message || 'Error al cerrar sesión',
        500
      );
    }
  }

  async getProfile(req, res) {
    try {
      // Validación de userId
      if (!req.userId) {
        return errorResponse(
          res,
          'Usuario no autenticado',
          401
        );
      }

      const user = await authService.getUser(req.userId);

      // Validar que el usuario existe
      if (!user) {
        return errorResponse(
          res,
          'Usuario no encontrado',
          404
        );
      }

      return successResponse(
        res,
        user,
        'Perfil obtenido exitosamente'
      );
    } catch (error) {
      console.error('Get profile error:', error);
      
      // Manejo específico de errores de usuario
      if (error.message.includes('not found')) {
        return errorResponse(
          res,
          'Usuario no encontrado',
          404
        );
      }
      
      return errorResponse(
        res,
        error.message || 'Error al obtener perfil',
        500
      );
    }
  }
}

module.exports = new AuthController();