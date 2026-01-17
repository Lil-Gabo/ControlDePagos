const CATEGORIAS_PREDETERMINADAS = [
  {
    nombre: 'Comida',
    color: '#FF6B6B',
    icono: 'utensils',
    es_predeterminada: true
  },
  {
    nombre: 'Transporte',
    color: '#4ECDC4',
    icono: 'car',
    es_predeterminada: true
  },
  {
    nombre: 'Ocio',
    color: '#FFE66D',
    icono: 'gamepad',
    es_predeterminada: true
  },
  {
    nombre: 'Gimnasio',
    color: '#95E1D3',
    icono: 'dumbbell',
    es_predeterminada: true
  },
  {
    nombre: 'Estudios',
    color: '#A8E6CF',
    icono: 'book',
    es_predeterminada: true
  },
  {
    nombre: 'Salud',
    color: '#FF8B94',
    icono: 'heart',
    es_predeterminada: true
  },
  {
    nombre: 'Servicios',
    color: '#C7CEEA',
    icono: 'bolt',
    es_predeterminada: true
  },
  {
    nombre: 'Otros',
    color: '#B4B4B4',
    icono: 'ellipsis',
    es_predeterminada: true
  }
];

const METODOS_PAGO = ['efectivo', 'tarjeta', 'transferencia'];

const PERIODOS = ['mensual', 'semanal'];

module.exports = {
  CATEGORIAS_PREDETERMINADAS,
  METODOS_PAGO,
  PERIODOS
};