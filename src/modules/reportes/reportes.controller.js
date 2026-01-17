const reportesService = require('./reportes.service');
const { successResponse, errorResponse } = require('../../utils/response.util');

class ReportesController {
  async getMensual(req, res) {
    try {
      const { mes, anio } = req.query;
      const currentDate = new Date();
      
      const targetMes = mes ? parseInt(mes) : currentDate.getMonth() + 1;
      const targetAnio = anio ? parseInt(anio) : currentDate.getFullYear();

      const reporte = await reportesService.generarReporteMensual(
        req.userId,
        targetMes,
        targetAnio
      );

      return successResponse(
        res,
        reporte,
        'Reporte mensual generado exitosamente'
      );
    } catch (error) {
      console.error('Get reporte mensual error:', error);
      return errorResponse(
        res,
        error.message || 'Error al generar el reporte mensual',
        500
      );
    }
  }
}

module.exports = new ReportesController();