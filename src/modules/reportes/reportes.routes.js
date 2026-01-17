const express = require('express');
const router = express.Router();
const reportesController = require('./reportes.controller');
const { query } = require('express-validator');
const validate = require('../../middleware/validation.middleware');
const authMiddleware = require('../../middleware/auth.middleware');

const reporteMensualValidator = [
  query('mes')
    .optional()
    .isInt({ min: 1, max: 12 })
    .withMessage('El mes debe estar entre 1 y 12'),
  query('anio')
    .optional()
    .isInt({ min: 2020, max: 2100 })
    .withMessage('El año debe ser válido')
];

router.use(authMiddleware);

router.get('/mensual', reporteMensualValidator, validate, reportesController.getMensual);

module.exports = router;