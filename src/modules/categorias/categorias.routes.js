const express = require('express');
const router = express.Router();
const categoriasController = require('./categorias.controller');
const {
  createCategoriaValidator,
  updateCategoriaValidator,
  categoriaIdValidator
} = require('./categorias.validator');
const validate = require('../../middleware/validation.middleware');
const authMiddleware = require('../../middleware/auth.middleware');

router.use(authMiddleware);

router.get('/', categoriasController.getAll);
router.post('/', createCategoriaValidator, validate, categoriasController.create);
router.put('/:id', [...categoriaIdValidator, ...updateCategoriaValidator], validate, categoriasController.update);
router.delete('/:id', categoriaIdValidator, validate, categoriasController.delete);

module.exports = router;