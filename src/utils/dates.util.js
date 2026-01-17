const obtenerPrimerDiaMes = (fecha = new Date()) => {
  const year = fecha.getFullYear();
  const month = fecha.getMonth();
  return new Date(year, month, 1);
};

const obtenerUltimoDiaMes = (fecha = new Date()) => {
  const year = fecha.getFullYear();
  const month = fecha.getMonth();
  return new Date(year, month + 1, 0);
};

const obtenerMesAnterior = (fecha = new Date()) => {
  const year = fecha.getFullYear();
  const month = fecha.getMonth();
  return new Date(year, month - 1, 1);
};

const formatearFecha = (fecha) => {
  if (!(fecha instanceof Date)) {
    fecha = new Date(fecha);
  }
  
  const year = fecha.getFullYear();
  const month = String(fecha.getMonth() + 1).padStart(2, '0');
  const day = String(fecha.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
};

const obtenerRangoSemana = (fecha = new Date()) => {
  const day = fecha.getDay();
  const diff = fecha.getDate() - day + (day === 0 ? -6 : 1);
  
  const primerDia = new Date(fecha.setDate(diff));
  const ultimoDia = new Date(primerDia);
  ultimoDia.setDate(primerDia.getDate() + 6);
  
  return {
    inicio: primerDia,
    fin: ultimoDia
  };
};

const esMismoMes = (fecha1, fecha2) => {
  return fecha1.getFullYear() === fecha2.getFullYear() &&
         fecha1.getMonth() === fecha2.getMonth();
};

const obtenerNombreMes = (numeroMes) => {
  const meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  return meses[numeroMes - 1];
};

module.exports = {
  obtenerPrimerDiaMes,
  obtenerUltimoDiaMes,
  obtenerMesAnterior,
  formatearFecha,
  obtenerRangoSemana,
  esMismoMes,
  obtenerNombreMes
};