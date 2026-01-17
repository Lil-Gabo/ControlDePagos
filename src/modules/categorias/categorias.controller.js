const categoriasService = require('./categorias.service');
const { successResponse, errorResponse } = require('../../utils/response.util');

class CategoriasController {
  async getAll(req, res) {
    try {
      const categorias = await categoriasService.getAll(req.userId);

      return successResponse(
        res,
        categorias,
        'Categorías obtenidas exitosamente'
      );
    } catch (error) {
      console.error('Get categorias error:', error);
      return errorResponse(
        res,
        error.message || 'Error al obtener las categorías',
        500
      );
    }
  }

  async create(req, res) {
    try {
      const categoria = await categoriasService.create(req.userId, req.body);

      return successResponse(
        res,
        categoria,
        'Categoría creada exitosamente',
        201
      );
    } catch (error) {
      console.error('Create categoria error:', error);
      return errorResponse(
        res,
        error.message || 'Error al crear la categoría',
        400
      );
    }
  }

  async update(req, res) {
    try {
      const categoria = await categoriasService.update(
        req.userId,
        req.params.id,
        req.body
      );

      return successResponse(
        res,
        categoria,
        'Categoría actualizada exitosamente'
      );
    } catch (error) {
      console.error('Update categoria error:', error);
      return errorResponse(
        res,
        error.message || 'Error al actualizar la categoría',
        400
      );
    }
  }

  async delete(req, res) {
    try {
      await categoriasService.delete(req.userId, req.params.id);

      return successResponse(
        res,
        null,
        'Categoría eliminada exitosamente'
      );
    } catch (error) {
      console.error('Delete categoria error:', error);
      return errorResponse(
        res,
        error.message || 'Error al eliminar la categoría',
        400
      );
    }
  }
}

module.exports = new CategoriasController();