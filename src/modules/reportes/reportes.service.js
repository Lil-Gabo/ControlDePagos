const { supabaseAdmin } = require('../../config/supabase');
const { obtenerNombreMes, formatearFecha } = require('../../utils/dates.util');

class ReportesService {
  async generarReporteMensual(userId, mes, anio) {
    const primerDia = new Date(anio, mes - 1, 1);
    const ultimoDia = new Date(anio, mes, 0);

    const primerDiaMesAnterior = new Date(anio, mes - 2, 1);
    const ultimoDiaMesAnterior = new Date(anio, mes - 1, 0);

    const { data: gastos } = await supabaseAdmin
      .from('gastos')
      .select(`
        monto,
        fecha,
        categorias(
          nombre,
          color
        )
      `)
      .eq('user_id', userId)
      .gte('fecha', formatearFecha(primerDia))
      .lte('fecha', formatearFecha(ultimoDia));

    const totalGastado = gastos?.reduce((sum, g) => sum + parseFloat(g.monto), 0) || 0;

    const { data: gastosMesAnterior } = await supabaseAdmin
      .from('gastos')
      .select('monto')
      .eq('user_id', userId)
      .gte('fecha', formatearFecha(primerDiaMesAnterior))
      .lte('fecha', formatearFecha(ultimoDiaMesAnterior));

    const totalMesAnterior = gastosMesAnterior?.reduce((sum, g) => sum + parseFloat(g.monto), 0) || 0;

    const agrupado = gastos?.reduce((acc, gasto) => {
      const nombre = gasto.categorias.nombre;
      if (!acc[nombre]) {
        acc[nombre] = {
          categoria: nombre,
          color: gasto.categorias.color,
          total: 0
        };
      }
      acc[nombre].total += parseFloat(gasto.monto);
      return acc;
    }, {}) || {};

    const gastosPorCategoria = Object.values(agrupado)
      .map(cat => ({
        ...cat,
        porcentaje: totalGastado > 0 ? Math.round((cat.total / totalGastado) * 10000) / 100 : 0
      }))
      .sort((a, b) => b.total - a.total);

    const categoriaMayorGasto = gastosPorCategoria.length > 0 
      ? gastosPorCategoria[0].categoria 
      : 'N/A';

    const totalDias = ultimoDia.getDate();
    const promedioDiario = totalGastado / totalDias;

    const diferencia = totalGastado - totalMesAnterior;
    const porcentajeDiferencia = totalMesAnterior > 0 
      ? (diferencia / totalMesAnterior) * 100 
      : 0;

    let mensajeComparacion = '';
    if (diferencia < 0) {
      mensajeComparacion = `Gastaste ${Math.abs(porcentajeDiferencia).toFixed(2)}% menos que el mes pasado. Buen trabajo.`;
    } else if (diferencia > 0) {
      mensajeComparacion = `Gastaste ${porcentajeDiferencia.toFixed(2)}% más que el mes pasado.`;
    } else {
      mensajeComparacion = 'Gastaste lo mismo que el mes pasado.';
    }

    const recomendaciones = this.generarRecomendaciones(
      gastosPorCategoria,
      porcentajeDiferencia
    );

    return {
      periodo: {
        mes,
        anio,
        nombre_mes: obtenerNombreMes(mes)
      },
      resumen: {
        total_gastado: Math.round(totalGastado * 100) / 100,
        categoria_mayor_gasto: categoriaMayorGasto,
        promedio_diario: Math.round(promedioDiario * 100) / 100,
        total_transacciones: gastos?.length || 0
      },
      comparacion_mes_anterior: {
        diferencia: Math.round(diferencia * 100) / 100,
        porcentaje: Math.round(porcentajeDiferencia * 100) / 100,
        mensaje: mensajeComparacion
      },
      gastos_por_categoria: gastosPorCategoria,
      recomendaciones
    };
  }

  generarRecomendaciones(gastosPorCategoria, porcentajeDiferencia) {
    const recomendaciones = [];

    if (gastosPorCategoria.length > 0) {
      const mayorCategoria = gastosPorCategoria[0];
      if (mayorCategoria.porcentaje > 40) {
        recomendaciones.push(
          `La categoría ${mayorCategoria.categoria} representa ${mayorCategoria.porcentaje}% de tus gastos. Considera reducir gastos en esta área.`
        );
      }

      const categoriasAltas = gastosPorCategoria.filter(c => c.porcentaje > 25);
      if (categoriasAltas.length > 1) {
        recomendaciones.push(
          'Tienes varias categorías con gastos elevados. Evalúa cuáles son prioritarias.'
        );
      }
    }

    if (porcentajeDiferencia > 15) {
      recomendaciones.push(
        'Tus gastos aumentaron significativamente este mes. Identifica qué cambió en tus hábitos.'
      );
    } else if (porcentajeDiferencia < -10) {
      recomendaciones.push(
        'Excelente reducción de gastos este mes. Mantén estos buenos hábitos.'
      );
    }

    if (recomendaciones.length === 0) {
      recomendaciones.push('Continúa monitoreando tus gastos regularmente para mantener el control.');
    }

    return recomendaciones;
  }
}

module.exports = new ReportesService();