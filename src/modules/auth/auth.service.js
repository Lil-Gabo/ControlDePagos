const { supabase, supabaseAdmin } = require('../../config/supabase');
const { CATEGORIAS_PREDETERMINADAS } = require('../../config/constants');

class AuthService {
  async register(email, password, nombre) {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nombre: nombre
        }
      }
    });

    if (authError) {
      throw new Error(authError.message);
    }

    const userId = authData.user.id;

    // Esperar un momento para que el trigger cree el usuario
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Verificar que el usuario fue creado
    const { data: userData, error: userError } = await supabaseAdmin
      .from('usuarios')
      .select('id')
      .eq('id', userId)
      .single();

    if (userError || !userData) {
      // Si el trigger no funcionó, crear manualmente
      const { error: insertError } = await supabaseAdmin
        .from('usuarios')
        .insert({
          id: userId,
          email,
          nombre
        });

      if (insertError) {
        throw new Error('Error al crear el perfil de usuario');
      }
    }

    // Crear categorías predeterminadas
    const categoriasConUserId = CATEGORIAS_PREDETERMINADAS.map(cat => ({
      ...cat,
      user_id: userId
    }));

    const { data: categoriasData, error: categoriasError } = await supabaseAdmin
      .from('categorias')
      .insert(categoriasConUserId)
      .select();

    if (categoriasError) {
      console.error('Error al crear categorías predeterminadas:', categoriasError);
      throw new Error('Error al crear categorías predeterminadas');
    }

    console.log('Categorías creadas:', categoriasData?.length || 0);

    return {
      user: {
        id: authData.user.id,
        email: authData.user.email,
        nombre
      },
      session: authData.session
    };
  }

  async login(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      throw new Error('Credenciales inválidas');
    }

    const { data: userData, error: userError } = await supabaseAdmin
      .from('usuarios')
      .select('id, email, nombre')
      .eq('id', data.user.id)
      .single();

    if (userError) {
      throw new Error('Error al obtener datos del usuario');
    }

    return {
      user: userData,
      session: data.session
    };
  }

  async logout(token) {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw new Error('Error al cerrar sesión');
    }

    return true;
  }

  async getUser(userId) {
    const { data, error } = await supabaseAdmin
      .from('usuarios')
      .select('id, email, nombre, created_at')
      .eq('id', userId)
      .single();

    if (error) {
      throw new Error('Usuario no encontrado');
    }

    return data;
  }
}

module.exports = new AuthService();