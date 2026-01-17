const presupuestosService = require('./presupuestos.service');
const { successResponse, errorResponse } = require('../../utils/response.util');

class PresupuestosController {
  async create(req, res) {
    try {
      const presupuesto = await presupuestosService.create(req.userId, req.body);

      return successResponse(
        res,
        presupuesto,
        'Presupuesto creado exitosamente',
        201
      );
    } catch (error) {
      console.error('Create presupuesto error:', error);
      return errorResponse(
        res,
        error.message || 'Error al crear el presupuesto',
        400
      );
    }
  }

  async getAll(req, res) {
    try {
      const presupuestos = await presupuestosService.getAll(req.userId, req.query);

      return successResponse(
        res,
        presupuestos,
        'Presupuestos obtenidos exitosamente'
      );
    } catch (error) {
      console.error('Get presupuestos error:', error);
      return errorResponse(
        res,
        error.message || 'Error al obtener los presupuestos',
        500
      );
    }
  }

  async update(req, res) {
    try {
      const presupuesto = await presupuestosService.update(
        req.userId,
        req.params.id,
        req.body
      );

      return successResponse(
        res,
        presupuesto,
        'Presupuesto actualizado exitosamente'
      );
    } catch (error) {
      console.error('Update presupuesto error:', error);
      return errorResponse(
        res,
        error.message || 'Error al actualizar el presupuesto',
        400
      );
    }
  }

  async delete(req, res) {
    try {
      await presupuestosService.delete(req.userId, req.params.id);

      return successResponse(
        res,
        null,
        'Presupuesto eliminado exitosamente'
      );
    } catch (error) {
      console.error('Delete presupuesto error:', error);
      return errorResponse(
        res,
        error.message || 'Error al eliminar el presupuesto',
        400
      );
    }
  }
}

module.exports = new PresupuestosController();