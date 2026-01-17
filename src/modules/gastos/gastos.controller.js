const gastosService = require('./gastos.service');
const { successResponse, errorResponse, paginatedResponse } = require('../../utils/response.util');

class GastosController {
  async create(req, res) {
    try {
      const gasto = await gastosService.create(req.userId, req.body);

      return successResponse(
        res,
        gasto,
        'Gasto creado exitosamente',
        201
      );
    } catch (error) {
      console.error('Create gasto error:', error);
      return errorResponse(
        res,
        error.message || 'Error al crear el gasto',
        400
      );
    }
  }

  async getAll(req, res) {
    try {
      const result = await gastosService.getAll(req.userId, req.query);

      return paginatedResponse(
        res,
        result.data,
        result.pagination,
        'Gastos obtenidos exitosamente'
      );
    } catch (error) {
      console.error('Get gastos error:', error);
      return errorResponse(
        res,
        error.message || 'Error al obtener los gastos',
        500
      );
    }
  }

  async getById(req, res) {
    try {
      const gasto = await gastosService.getById(req.userId, req.params.id);

      return successResponse(
        res,
        gasto,
        'Gasto obtenido exitosamente'
      );
    } catch (error) {
      console.error('Get gasto by id error:', error);
      return errorResponse(
        res,
        error.message || 'Error al obtener el gasto',
        404
      );
    }
  }

  async update(req, res) {
    try {
      const gasto = await gastosService.update(req.userId, req.params.id, req.body);

      return successResponse(
        res,
        gasto,
        'Gasto actualizado exitosamente'
      );
    } catch (error) {
      console.error('Update gasto error:', error);
      return errorResponse(
        res,
        error.message || 'Error al actualizar el gasto',
        400
      );
    }
  }

  async delete(req, res) {
    try {
      await gastosService.delete(req.userId, req.params.id);

      return successResponse(
        res,
        null,
        'Gasto eliminado exitosamente'
      );
    } catch (error) {
      console.error('Delete gasto error:', error);
      return errorResponse(
        res,
        error.message || 'Error al eliminar el gasto',
        404
      );
    }
  }
}

module.exports = new GastosController();