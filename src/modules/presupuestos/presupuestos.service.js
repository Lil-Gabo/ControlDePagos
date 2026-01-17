const { supabaseAdmin } = require('../../config/supabase');

class PresupuestosService {
  async create(userId, presupuestoData) {
    const { categoria_id, monto_limite, periodo, mes, anio } = presupuestoData;

    const { data: categoria } = await supabaseAdmin
      .from('categorias')
      .select('id')
      .eq('id', categoria_id)
      .eq('user_id', userId)
      .single();

    if (!categoria) {
      throw new Error('La categoría no existe o no pertenece al usuario');
    }

    const { data: existing } = await supabaseAdmin
      .from('presupuestos')
      .select('id')
      .eq('user_id', userId)
      .eq('categoria_id', categoria_id)
      .eq('mes', mes)
      .eq('anio', anio)
      .single();

    if (existing) {
      throw new Error('Ya existe un presupuesto para esta categoría en este periodo');
    }

    const { data, error } = await supabaseAdmin
      .from('presupuestos')
      .insert({
        user_id: userId,
        categoria_id,
        monto_limite,
        periodo,
        mes,
        anio
      })
      .select()
      .single();

    if (error) {
      throw new Error('Error al crear el presupuesto');
    }

    return data;
  }

  async getAll(userId, filters = {}) {
    const { mes, anio } = filters;
    const currentDate = new Date();
    const targetMes = mes || currentDate.getMonth() + 1;
    const targetAnio = anio || currentDate.getFullYear();

    const { data: presupuestos, error } = await supabaseAdmin
      .from('presupuestos')
      .select(`
        id,
        monto_limite,
        periodo,
        mes,
        anio,
        created_at,
        categorias(
          id,
          nombre,
          color,
          icono
        )
      `)
      .eq('user_id', userId)
      .eq('mes', targetMes)
      .eq('anio', targetAnio);

    if (error) {
      throw new Error('Error al obtener los presupuestos');
    }

    const presupuestosConGastos = await Promise.all(
      presupuestos.map(async (presupuesto) => {
        const primerDia = new Date(targetAnio, targetMes - 1, 1);
        const ultimoDia = new Date(targetAnio, targetMes, 0);

        const { data: gastos } = await supabaseAdmin
          .from('gastos')
          .select('monto')
          .eq('user_id', userId)
          .eq('categoria_id', presupuesto.categorias.id)
          .gte('fecha', primerDia.toISOString().split('T')[0])
          .lte('fecha', ultimoDia.toISOString().split('T')[0]);

        const montoGastado = gastos?.reduce((sum, g) => sum + parseFloat(g.monto), 0) || 0;
        const porcentajeUsado = (montoGastado / parseFloat(presupuesto.monto_limite)) * 100;

        let estado = 'normal';
        if (porcentajeUsado >= 95) {
          estado = 'critico';
        } else if (porcentajeUsado >= 80) {
          estado = 'advertencia';
        } else if (porcentajeUsado >= 60) {
          estado = 'atencion';
        }

        return {
          id: presupuesto.id,
          categoria: presupuesto.categorias,
          monto_limite: parseFloat(presupuesto.monto_limite),
          monto_gastado: montoGastado,
          monto_restante: parseFloat(presupuesto.monto_limite) - montoGastado,
          porcentaje_usado: Math.round(porcentajeUsado * 100) / 100,
          periodo: presupuesto.periodo,
          mes: presupuesto.mes,
          anio: presupuesto.anio,
          estado,
          created_at: presupuesto.created_at
        };
      })
    );

    return presupuestosConGastos;
  }

  async update(userId, presupuestoId, updateData) {
    const { data: presupuesto } = await supabaseAdmin
      .from('presupuestos')
      .select('id')
      .eq('id', presupuestoId)
      .eq('user_id', userId)
      .single();

    if (!presupuesto) {
      throw new Error('Presupuesto no encontrado');
    }

    const { data, error } = await supabaseAdmin
      .from('presupuestos')
      .update(updateData)
      .eq('id', presupuestoId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw new Error('Error al actualizar el presupuesto');
    }

    return data;
  }

  async delete(userId, presupuestoId) {
    const { data: presupuesto } = await supabaseAdmin
      .from('presupuestos')
      .select('id')
      .eq('id', presupuestoId)
      .eq('user_id', userId)
      .single();

    if (!presupuesto) {
      throw new Error('Presupuesto no encontrado');
    }

    const { error } = await supabaseAdmin
      .from('presupuestos')
      .delete()
      .eq('id', presupuestoId)
      .eq('user_id', userId);

    if (error) {
      throw new Error('Error al eliminar el presupuesto');
    }

    return true;
  }
}

module.exports = new PresupuestosService();