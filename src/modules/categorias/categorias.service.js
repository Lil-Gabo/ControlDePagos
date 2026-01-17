const { supabaseAdmin } = require('../../config/supabase');

class CategoriasService {
  async getAll(userId) {
    const { data, error } = await supabaseAdmin
      .from('categorias')
      .select('id, nombre, color, icono, es_predeterminada, created_at')
      .eq('user_id', userId)
      .order('es_predeterminada', { ascending: false })
      .order('nombre', { ascending: true });

    if (error) {
      throw new Error('Error al obtener las categorías');
    }

    return data;
  }

  async create(userId, categoriaData) {
    const { nombre, color, icono } = categoriaData;

    const { data: existingCategoria } = await supabaseAdmin
      .from('categorias')
      .select('id')
      .eq('user_id', userId)
      .eq('nombre', nombre)
      .single();

    if (existingCategoria) {
      throw new Error('Ya existe una categoría con ese nombre');
    }

    const { data, error } = await supabaseAdmin
      .from('categorias')
      .insert({
        user_id: userId,
        nombre,
        color,
        icono,
        es_predeterminada: false
      })
      .select()
      .single();

    if (error) {
      throw new Error('Error al crear la categoría');
    }

    return data;
  }

  async update(userId, categoriaId, updateData) {
    const { data: categoria } = await supabaseAdmin
      .from('categorias')
      .select('id, es_predeterminada')
      .eq('id', categoriaId)
      .eq('user_id', userId)
      .single();

    if (!categoria) {
      throw new Error('Categoría no encontrada');
    }

    if (categoria.es_predeterminada) {
      throw new Error('No se pueden modificar las categorías predeterminadas');
    }

    const { data, error } = await supabaseAdmin
      .from('categorias')
      .update(updateData)
      .eq('id', categoriaId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw new Error('Error al actualizar la categoría');
    }

    return data;
  }

  async delete(userId, categoriaId) {
    const { data: categoria } = await supabaseAdmin
      .from('categorias')
      .select('id, es_predeterminada')
      .eq('id', categoriaId)
      .eq('user_id', userId)
      .single();

    if (!categoria) {
      throw new Error('Categoría no encontrada');
    }

    if (categoria.es_predeterminada) {
      throw new Error('No se pueden eliminar las categorías predeterminadas');
    }

    const { error } = await supabaseAdmin
      .from('categorias')
      .delete()
      .eq('id', categoriaId)
      .eq('user_id', userId);

    if (error) {
      throw new Error('Error al eliminar la categoría');
    }

    return true;
  }
}

module.exports = new CategoriasService();