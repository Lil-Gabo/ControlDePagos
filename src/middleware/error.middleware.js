const { errorResponse } = require('../utils/response.util');

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  if (err.name === 'ValidationError') {
    return errorResponse(res, 'Error de validación', 400, err.errors);
  }

  if (err.code === '23505') {
    return errorResponse(res, 'El recurso ya existe', 409);
  }

  if (err.code === '23503') {
    return errorResponse(res, 'Referencia inválida', 400);
  }

  if (err.code === '22P02') {
    return errorResponse(res, 'Formato de datos inválido', 400);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Error interno del servidor';

  return errorResponse(res, message, statusCode);
};

const notFoundHandler = (req, res) => {
  return errorResponse(res, 'Ruta no encontrada', 404);
};

module.exports = {
  errorHandler,
  notFoundHandler
};