const express = require('express');
const router = express.Router();
const presupuestosController = require('./presupuestos.controller');
const {
  createPresupuestoValidator,
  updatePresupuestoValidator,
  getPresupuestosValidator,
  presupuestoIdValidator
} = require('./presupuestos.validator');
const validate = require('../../middleware/validation.middleware');
const authMiddleware = require('../../middleware/auth.middleware');

router.use(authMiddleware);

router.post('/', createPresupuestoValidator, validate, presupuestosController.create);
router.get('/', getPresupuestosValidator, validate, presupuestosController.getAll);
router.put('/:id', [...presupuestoIdValidator, ...updatePresupuestoValidator], validate, presupuestosController.update);
router.delete('/:id', presupuestoIdValidator, validate, presupuestosController.delete);

module.exports = router;