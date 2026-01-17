const { supabaseAdmin } = require('../../config/supabase');

class GastosService {
  async create(userId, gastoData) {
    const { categoria_id, monto, descripcion, metodo_pago, fecha } = gastoData;

    const { data: categoria } = await supabaseAdmin
      .from('categorias')
      .select('id')
      .eq('id', categoria_id)
      .eq('user_id', userId)
      .single();

    if (!categoria) {
      throw new Error('La categoría no existe o no pertenece al usuario');
    }

    const { data, error } = await supabaseAdmin
      .from('gastos')
      .insert({
        user_id: userId,
        categoria_id,
        monto,
        descripcion: descripcion || null,
        metodo_pago,
        fecha: fecha || new Date().toISOString().split('T')[0]
      })
      .select()
      .single();

    if (error) {
      throw new Error('Error al crear el gasto');
    }

    return data;
  }

  async getAll(userId, filters = {}) {
    const {
      fecha_inicio,
      fecha_fin,
      categoria_id,
      metodo_pago,
      limit = 50,
      offset = 0
    } = filters;

    let query = supabaseAdmin
      .from('gastos')
      .select(`
        id,
        monto,
        descripcion,
        metodo_pago,
        fecha,
        created_at,
        categorias!inner(
          id,
          nombre,
          color,
          icono
        )
      `, { count: 'exact' })
      .eq('user_id', userId)
      .order('fecha', { ascending: false })
      .order('created_at', { ascending: false });

    if (fecha_inicio) {
      query = query.gte('fecha', fecha_inicio);
    }

    if (fecha_fin) {
      query = query.lte('fecha', fecha_fin);
    }

    if (categoria_id) {
      query = query.eq('categoria_id', categoria_id);
    }

    if (metodo_pago) {
      query = query.eq('metodo_pago', metodo_pago);
    }

    query = query.range(offset, offset + limit - 1);

    const { data, error, count } = await query;

    if (error) {
      throw new Error('Error al obtener los gastos');
    }

    const formattedData = data.map(gasto => ({
      id: gasto.id,
      categoria: gasto.categorias,
      monto: parseFloat(gasto.monto),
      descripcion: gasto.descripcion,
      metodo_pago: gasto.metodo_pago,
      fecha: gasto.fecha,
      created_at: gasto.created_at
    }));

    return {
      data: formattedData,
      pagination: {
        total: count,
        limit,
        offset
      }
    };
  }

  async getById(userId, gastoId) {
    const { data, error } = await supabaseAdmin
      .from('gastos')
      .select(`
        id,
        monto,
        descripcion,
        metodo_pago,
        fecha,
        created_at,
        categorias(
          id,
          nombre,
          color,
          icono
        )
      `)
      .eq('id', gastoId)
      .eq('user_id', userId)
      .single();

    if (error || !data) {
      throw new Error('Gasto no encontrado');
    }

    return {
      id: data.id,
      categoria: data.categorias,
      monto: parseFloat(data.monto),
      descripcion: data.descripcion,
      metodo_pago: data.metodo_pago,
      fecha: data.fecha,
      created_at: data.created_at
    };
  }

  async update(userId, gastoId, updateData) {
    const { data: existingGasto } = await supabaseAdmin
      .from('gastos')
      .select('id')
      .eq('id', gastoId)
      .eq('user_id', userId)
      .single();

    if (!existingGasto) {
      throw new Error('Gasto no encontrado');
    }

    if (updateData.categoria_id) {
      const { data: categoria } = await supabaseAdmin
        .from('categorias')
        .select('id')
        .eq('id', updateData.categoria_id)
        .eq('user_id', userId)
        .single();

      if (!categoria) {
        throw new Error('La categoría no existe o no pertenece al usuario');
      }
    }

    const { data, error } = await supabaseAdmin
      .from('gastos')
      .update({
        ...updateData,
        updated_at: new Date().toISOString()
      })
      .eq('id', gastoId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw new Error('Error al actualizar el gasto');
    }

    return data;
  }

  async delete(userId, gastoId) {
    const { data: existingGasto } = await supabaseAdmin
      .from('gastos')
      .select('id')
      .eq('id', gastoId)
      .eq('user_id', userId)
      .single();

    if (!existingGasto) {
      throw new Error('Gasto no encontrado');
    }

    const { error } = await supabaseAdmin
      .from('gastos')
      .delete()
      .eq('id', gastoId)
      .eq('user_id', userId);

    if (error) {
      throw new Error('Error al eliminar el gasto');
    }

    return true;
  }
}

module.exports = new GastosService();