const MENSAJES_MOTIVACIONALES = {
  excelente: [
    'Excelente control financiero este mes',
    'Vas por buen camino hacia tus objetivos',
    'Tus hábitos financieros están mejorando notablemente',
    'Continúa así, estás construyendo un futuro sólido',
    'Tu disciplina financiera es admirable'
  ],
  bueno: [
    'Buen trabajo manteniendo el control',
    'Estás cuidando bien tus finanzas',
    'Continúa así, vas bien encaminado',
    'Tus esfuerzos están dando resultados',
    'Mantén este ritmo de control de gastos'
  ],
  advertencia: [
    'Cuidado, estás cerca de tu límite mensual',
    'Considera reducir gastos innecesarios',
    'Revisa tus próximas compras cuidadosamente',
    'Es momento de ser más cauteloso con tus gastos',
    'Piensa dos veces antes de tu próxima compra'
  ],
  critico: [
    'Has superado tu presupuesto este mes',
    'Es momento de ajustar tus gastos',
    'Revisa tus categorías con mayor gasto',
    'Necesitas replantear tu estrategia financiera',
    'Considera crear un plan de ajuste de gastos'
  ],
  gasto_bajo: [
    'Buena decisión financiera',
    'Cada pequeño ahorro cuenta',
    'Estás construyendo mejores hábitos',
    'Decisión inteligente',
    'Así se cuida el dinero'
  ],
  comparacion_positiva: [
    'Tu control financiero ha mejorado',
    'Excelente progreso comparado con meses anteriores',
    'Estás en el camino correcto',
    'Tus esfuerzos están dando frutos',
    'Sigue así, la mejora es notable'
  ],
  comparacion_negativa: [
    'Este mes gastaste más que el anterior',
    'Considera volver a tus hábitos del mes pasado',
    'Identifica qué cambió en tus gastos',
    'Es momento de retomar el control',
    'Reflexiona sobre tus gastos recientes'
  ]
};

const obtenerMensajeMotivacional = (porcentajePresupuesto, tendenciaMes = 0) => {
  let categoria;

  if (porcentajePresupuesto < 60) {
    categoria = 'excelente';
  } else if (porcentajePresupuesto < 80) {
    categoria = 'bueno';
  } else if (porcentajePresupuesto < 95) {
    categoria = 'advertencia';
  } else {
    categoria = 'critico';
  }

  const mensajes = MENSAJES_MOTIVACIONALES[categoria];
  const mensajePrincipal = mensajes[Math.floor(Math.random() * mensajes.length)];

  const resultado = [mensajePrincipal];

  if (tendenciaMes < 0 && porcentajePresupuesto < 80) {
    const mensajeComparacion = MENSAJES_MOTIVACIONALES.comparacion_positiva[
      Math.floor(Math.random() * MENSAJES_MOTIVACIONALES.comparacion_positiva.length)
    ];
    resultado.push(mensajeComparacion);
  } else if (tendenciaMes > 10) {
    const mensajeComparacion = MENSAJES_MOTIVACIONALES.comparacion_negativa[
      Math.floor(Math.random() * MENSAJES_MOTIVACIONALES.comparacion_negativa.length)
    ];
    resultado.push(mensajeComparacion);
  }

  return resultado;
};

const obtenerMensajeGastoBajo = () => {
  const mensajes = MENSAJES_MOTIVACIONALES.gasto_bajo;
  return mensajes[Math.floor(Math.random() * mensajes.length)];
};

module.exports = {
  obtenerMensajeMotivacional,
  obtenerMensajeGastoBajo,
  MENSAJES_MOTIVACIONALES
};