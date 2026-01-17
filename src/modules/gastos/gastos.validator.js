const { body, query, param } = require('express-validator');
const { METODOS_PAGO } = require('../../config/constants');

const createGastoValidator = [
  body('categoria_id')
    .isInt({ min: 1 })
    .withMessage('Debe proporcionar un ID de categoría válido'),
  body('monto')
    .isFloat({ min: 0.01 })
    .withMessage('El monto debe ser mayor a 0'),
  body('descripcion')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('La descripción no puede exceder 500 caracteres'),
  body('metodo_pago')
    .isIn(METODOS_PAGO)
    .withMessage(`El método de pago debe ser uno de: ${METODOS_PAGO.join(', ')}`),
  body('fecha')
    .optional()
    .isISO8601()
    .withMessage('La fecha debe estar en formato YYYY-MM-DD')
];

const updateGastoValidator = [
  body('categoria_id')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Debe proporcionar un ID de categoría válido'),
  body('monto')
    .optional()
    .isFloat({ min: 0.01 })
    .withMessage('El monto debe ser mayor a 0'),
  body('descripcion')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('La descripción no puede exceder 500 caracteres'),
  body('metodo_pago')
    .optional()
    .isIn(METODOS_PAGO)
    .withMessage(`El método de pago debe ser uno de: ${METODOS_PAGO.join(', ')}`),
  body('fecha')
    .optional()
    .isISO8601()
    .withMessage('La fecha debe estar en formato YYYY-MM-DD')
];

const getGastosValidator = [
  query('fecha_inicio')
    .optional()
    .isISO8601()
    .withMessage('La fecha de inicio debe estar en formato YYYY-MM-DD'),
  query('fecha_fin')
    .optional()
    .isISO8601()
    .withMessage('La fecha de fin debe estar en formato YYYY-MM-DD'),
  query('categoria_id')
    .optional()
    .isInt({ min: 1 })
    .withMessage('El ID de categoría debe ser un número válido'),
  query('metodo_pago')
    .optional()
    .isIn(METODOS_PAGO)
    .withMessage(`El método de pago debe ser uno de: ${METODOS_PAGO.join(', ')}`),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('El límite debe estar entre 1 y 100'),
  query('offset')
    .optional()
    .isInt({ min: 0 })
    .withMessage('El offset debe ser un número positivo')
];

const gastoIdValidator = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID de gasto inválido')
];

module.exports = {
  createGastoValidator,
  updateGastoValidator,
  getGastosValidator,
  gastoIdValidator
};