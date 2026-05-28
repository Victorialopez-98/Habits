const fecha = [
  new Date("01-02-2026"),
  new Date("02-02-2026"),
  new Date("03-02-2026"),
  new Date("10-02-2026"),
  new Date("11-02-2026"),
];

function calucularRacha(fecha: Date[]): number {
  if (fecha.length === 0) return 0;
  const fechasOrdenadas = [...fecha].sort((a, b) => a.getTime() - b.getTime());
  const dia = 1000 * 60 * 60 * 24;
  let racha = 1;
  for (let i = fechasOrdenadas.length - 1; i > 0; i--) {
    const anterior = normalizar(fechasOrdenadas[i - 1]);
    const actual = normalizar(fechasOrdenadas[i]);
    if (actual.getTime() - anterior.getTime() === dia) {
      racha++;
    } else {
      break;
    }
  }
  return racha;
}
function normalizar(fecha: Date): Date {
  return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
}
//console.log(calucularRacha(fecha));
