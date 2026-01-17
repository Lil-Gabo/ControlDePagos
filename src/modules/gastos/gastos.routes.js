const express = require('express');
const router = express.Router();
const gastosController = require('./gastos.controller');
const {
  createGastoValidator,
  updateGastoValidator,
  getGastosValidator,
  gastoIdValidator
} = require('./gastos.validator');
const validate = require('../../middleware/validation.middleware');
const authMiddleware = require('../../middleware/auth.middleware');

router.use(authMiddleware);

router.post('/', createGastoValidator, validate, gastosController.create);
router.get('/', getGastosValidator, validate, gastosController.getAll);
router.get('/:id', gastoIdValidator, validate, gastosController.getById);
router.put('/:id', [...gastoIdValidator, ...updateGastoValidator], validate, gastosController.update);
router.delete('/:id', gastoIdValidator, validate, gastosController.delete);

module.exports = router;