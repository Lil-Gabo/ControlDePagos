const { supabase } = require('../config/supabase');
const { errorResponse } = require('../utils/response.util');

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(res, 'Token de autenticación no proporcionado', 401);
    }

    const token = authHeader.substring(7);

    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      return errorResponse(res, 'Token inválido o expirado', 401);
    }

    req.user = user;
    req.userId = user.id;
    
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return errorResponse(res, 'Error en la autenticación', 500);
  }
};

module.exports = authMiddleware;