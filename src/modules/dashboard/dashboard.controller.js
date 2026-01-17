const dashboardService = require('./dashboard.service');
const { successResponse, errorResponse } = require('../../utils/response.util');

class DashboardController {
  async getDashboard(req, res) {
    try {
      const { periodo } = req.query;
      
      const dashboard = await dashboardService.getDashboard(req.userId, periodo);

      return successResponse(
        res,
        dashboard,
        'Dashboard obtenido exitosamente'
      );
    } catch (error) {
      console.error('Get dashboard error:', error);
      return errorResponse(
        res,
        error.message || 'Error al obtener el dashboard',
        500
      );
    }
  }
}

module.exports = new DashboardController();