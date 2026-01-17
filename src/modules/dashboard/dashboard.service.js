const { supabaseAdmin } = require('../../config/supabase');
const { obtenerMensajeMotivacional } = require('../../utils/mensajes.util');
const { 
  obtenerPrimerDiaMes, 
  obtenerUltimoDiaMes,
  obtenerMesAnterior,
  formatearFecha
} = require('../../utils/dates.util');

class DashboardService {
  async getDashboard(userId, periodo = 'mes') {
    const hoy = new Date();
    const primerDiaMes = obtenerPrimerDiaMes(hoy);
    const ultimoDiaMes = obtenerUltimoDiaMes(hoy);

    const totalHoy = await this.calcularTotalHoy(userId, hoy);
    const totalMes = await this.calcularTotalMes(userId, primerDiaMes, ultimoDiaMes);
    const gastosPorCategoria = await this.obtenerGastosPorCategoria(userId, primerDiaMes, ultimoDiaMes);
    const gastosPorDia = await this.obtenerGastosPorDia(userId, primerDiaMes, ultimoDiaMes);
    
    const { presupuestoTotal, presupuestoRestante, porcentajeUsado } = 
      await this.calcularPresupuesto(userId, hoy);

    const tendenciaMes = await this.calcularTendenciaMes(userId, hoy);

    const mensajes = obtenerMensajeMotivacional(porcentajeUsado, tendenciaMes);

    return {
      resumen: {
        total_gastado_hoy: totalHoy,
        total_gastado_mes: totalMes,
        presupuesto_total: presupuestoTotal,
        presupuesto_restante: presupuestoRestante,
        porcentaje_usado: porcentajeUsado
      },
      gastos_por_categoria: gastosPorCategoria,
      gastos_por_dia: gastosPorDia,
      mensajes_motivacionales: mensajes
    };
  }

  async calcularTotalHoy(userId, fecha) {
    const fechaStr = formatearFecha(fecha);

    const { data, error } = await supabaseAdmin
      .from('gastos')
      .select('monto')
      .eq('user_id', userId)
      .eq('fecha', fechaStr);

    if (error) return 0;

    return data.reduce((sum, gasto) => sum + parseFloat(gasto.monto), 0);
  }

  async calcularTotalMes(userId, primerDia, ultimoDia) {
    const { data, error } = await supabaseAdmin
      .from('gastos')
      .select('monto')
      .eq('user_id', userId)
      .gte('fecha', formatearFecha(primerDia))
      .lte('fecha', formatearFecha(ultimoDia));

    if (error) return 0;

    return data.reduce((sum, gasto) => sum + parseFloat(gasto.monto), 0);
  }

  async obtenerGastosPorCategoria(userId, primerDia, ultimoDia) {
    const { data, error } = await supabaseAdmin
      .from('gastos')
      .select(`
        monto,
        categorias(
          nombre,
          color,
          icono
        )
      `)
      .eq('user_id', userId)
      .gte('fecha', formatearFecha(primerDia))
      .lte('fecha', formatearFecha(ultimoDia));

    if (error) return [];

    const agrupado = data.reduce((acc, gasto) => {
      const nombre = gasto.categorias.nombre;
      if (!acc[nombre]) {
        acc[nombre] = {
          categoria: nombre,
          color: gasto.categorias.color,
          icono: gasto.categorias.icono,
          total: 0
        };
      }
      acc[nombre].total += parseFloat(gasto.monto);
      return acc;
    }, {});

    const resultado = Object.values(agrupado);
    const totalGeneral = resultado.reduce((sum, cat) => sum + cat.total, 0);

    return resultado.map(cat => ({
      ...cat,
      porcentaje: totalGeneral > 0 ? Math.round((cat.total / totalGeneral) * 10000) / 100 : 0
    })).sort((a, b) => b.total - a.total);
  }

  async obtenerGastosPorDia(userId, primerDia, ultimoDia) {
    const { data, error } = await supabaseAdmin
      .from('gastos')
      .select('monto, fecha')
      .eq('user_id', userId)
      .gte('fecha', formatearFecha(primerDia))
      .lte('fecha', formatearFecha(ultimoDia))
      .order('fecha', { ascending: true });

    if (error) return [];

    const agrupado = data.reduce((acc, gasto) => {
      if (!acc[gasto.fecha]) {
        acc[gasto.fecha] = 0;
      }
      acc[gasto.fecha] += parseFloat(gasto.monto);
      return acc;
    }, {});

    return Object.entries(agrupado).map(([fecha, total]) => ({
      fecha,
      total: Math.round(total * 100) / 100
    }));
  }

  async calcularPresupuesto(userId, fecha) {
    const mes = fecha.getMonth() + 1;
    const anio = fecha.getFullYear();

    const { data: presupuestos } = await supabaseAdmin
      .from('presupuestos')
      .select('monto_limite')
      .eq('user_id', userId)
      .eq('mes', mes)
      .eq('anio', anio);

    const presupuestoTotal = presupuestos
      ? presupuestos.reduce((sum, p) => sum + parseFloat(p.monto_limite), 0)
      : 0;

    const totalGastado = await this.calcularTotalMes(
      userId,
      obtenerPrimerDiaMes(fecha),
      obtenerUltimoDiaMes(fecha)
    );

    const presupuestoRestante = presupuestoTotal - totalGastado;
    const porcentajeUsado = presupuestoTotal > 0 
      ? Math.round((totalGastado / presupuestoTotal) * 10000) / 100
      : 0;

    return {
      presupuestoTotal: Math.round(presupuestoTotal * 100) / 100,
      presupuestoRestante: Math.round(presupuestoRestante * 100) / 100,
      porcentajeUsado
    };
  }

  async calcularTendenciaMes(userId, fecha) {
    const mesAnteriorInicio = obtenerPrimerDiaMes(obtenerMesAnterior(fecha));
    const mesAnteriorFin = obtenerUltimoDiaMes(obtenerMesAnterior(fecha));

    const totalMesAnterior = await this.calcularTotalMes(userId, mesAnteriorInicio, mesAnteriorFin);
    const totalMesActual = await this.calcularTotalMes(
      userId,
      obtenerPrimerDiaMes(fecha),
      obtenerUltimoDiaMes(fecha)
    );

    if (totalMesAnterior === 0) return 0;

    const diferencia = totalMesActual - totalMesAnterior;
    const porcentaje = (diferencia / totalMesAnterior) * 100;

    return Math.round(porcentaje * 100) / 100;
  }
}

module.exports = new DashboardService();