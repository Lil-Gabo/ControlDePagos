const { body, param } = require('express-validator');

const createCategoriaValidator = [
  body('nombre')
    .trim()
    .notEmpty()
    .withMessage('El nombre es requerido')
    .isLength({ min: 2, max: 50 })
    .withMessage('El nombre debe tener entre 2 y 50 caracteres'),
  body('color')
    .matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
    .withMessage('El color debe estar en formato hexadecimal (ej: #FF5733)'),
  body('icono')
    .trim()
    .notEmpty()
    .withMessage('El icono es requerido')
    .isLength({ min: 2, max: 50 })
    .withMessage('El icono debe tener entre 2 y 50 caracteres')
];

const updateCategoriaValidator = [
  body('nombre')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('El nombre debe tener entre 2 y 50 caracteres'),
  body('color')
    .optional()
    .matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
    .withMessage('El color debe estar en formato hexadecimal (ej: #FF5733)'),
  body('icono')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('El icono debe tener entre 2 y 50 caracteres')
];

const categoriaIdValidator = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID de categoría inválido')
];

module.exports = {
  createCategoriaValidator,
  updateCategoriaValidator,
  categoriaIdValidator
};