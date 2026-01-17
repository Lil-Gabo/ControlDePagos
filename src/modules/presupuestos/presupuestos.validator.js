const { body, query, param } = require('express-validator');
const { PERIODOS } = require('../../config/constants');

const createPresupuestoValidator = [
  body('categoria_id')
    .isInt({ min: 1 })
    .withMessage('Debe proporcionar un ID de categoría válido'),
  body('monto_limite')
    .isFloat({ min: 0.01 })
    .withMessage('El monto límite debe ser mayor a 0'),
  body('periodo')
    .isIn(PERIODOS)
    .withMessage(`El periodo debe ser uno de: ${PERIODOS.join(', ')}`),
  body('mes')
    .isInt({ min: 1, max: 12 })
    .withMessage('El mes debe estar entre 1 y 12'),
  body('anio')
    .isInt({ min: 2020, max: 2100 })
    .withMessage('El año debe ser válido')
];

const updatePresupuestoValidator = [
  body('monto_limite')
    .optional()
    .isFloat({ min: 0.01 })
    .withMessage('El monto límite debe ser mayor a 0'),
  body('periodo')
    .optional()
    .isIn(PERIODOS)
    .withMessage(`El periodo debe ser uno de: ${PERIODOS.join(', ')}`)
];

const getPresupuestosValidator = [
  query('mes')
    .optional()
    .isInt({ min: 1, max: 12 })
    .withMessage('El mes debe estar entre 1 y 12'),
  query('anio')
    .optional()
    .isInt({ min: 2020, max: 2100 })
    .withMessage('El año debe ser válido')
];

const presupuestoIdValidator = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID de presupuesto inválido')
];

module.exports = {
  createPresupuestoValidator,
  updatePresupuestoValidator,
  getPresupuestosValidator,
  presupuestoIdValidator
};