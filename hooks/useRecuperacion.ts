import { useEffect, useState } from "react";
import { Habit } from "../constants/models";

//función para calcular los hábitos criticos que ya deberian haberse completado o no
function calcularPorcentaje(h: Habit): number {
  const hoy = new Date().toLocaleDateString("en-CA").split("T")[0];
  const inicio = new Date(h.fechaCreacion);
  const actual = new Date(hoy);
  const diffDias = Math.floor(
    (actual.getTime() - inicio.getTime()) / (1000 * 60 * 60 * 24),
  );
  let posibles = 1;
  switch (h.frecuencia) {
    case "diario":
      posibles = diffDias + 1; // +1 para incluir el día de creación
      break;
    case "semanal":
      posibles = Math.floor(diffDias / 7) + 1; // +1 para incluir la semana de creación
      break;
    case "quincenal":
      posibles = Math.floor(diffDias / 15) + 1; // +1 para incluir la quincena de creación
      break;
    case "mensual":
      posibles = Math.floor(diffDias / 30) + 1;
      break;
  }
  const completados = h.completadoDias?.length ?? 0;
  return posibles === 0 ? 0 : completados / posibles;
}
//función para obtener los hábitos críticos: aquellos que no se han completado hoy y ya deberían haberse completado
function getHabitosCriticos(habits: Habit[]): string[] {
  return habits
    .map((h) => ({
      id: h.id,
      porcentaje: calcularPorcentaje(h),
    }))
    .sort((a, b) => a.porcentaje - b.porcentaje)
    .slice(0, 2)
    .map((item) => item.id);
}
export function useRecuperacion(
  habits: Habit[],
  vidas: number,
  vidaMaxima: number,
  setPlatayerStats: any,
) {
  //constantes para los hábitos críticos no cumplidos
  const [mostrarRecuperacion, setMostrarRecuperacion] = useState(false);
  const [habitosRecuperacion, setHabitosRecuperacion] = useState<string[]>([]);
  const hoy = new Date().toLocaleDateString("en-CA").split("T")[0];
  //mensaje de recuperación
  const [mostrarExito, setMostrarExito] = useState(false);
  //activar el modo recuperación si el jugador llega a 0 vidas
  useEffect(() => {
    if (vidas === 0 && !mostrarRecuperacion) {
      // 🔴 Reiniciar progreso
      setPlatayerStats((prev: any) => ({
        ...prev,
        nivel: 1,
        experiencia: 0,
        experienciaNecesaria: 100,
      }));

      const seleccionados = getHabitosCriticos(habits);
      setHabitosRecuperacion(seleccionados);
      setMostrarRecuperacion(true);
    }
  }, [vidas, habits]);
  //contar completados
  const completados = habitosRecuperacion.filter((id) => {
    const h = habits.find((x) => x.id === id);
    return h?.completadoDias?.includes(hoy);
  }).length;
  //recuperar vidas
  useEffect(() => {
    if (
      mostrarRecuperacion &&
      habitosRecuperacion.length > 0 &&
      completados >= habitosRecuperacion.length
    ) {
      setPlatayerStats((prev: any) => ({
        ...prev,
        vidas: vidaMaxima,
      }));
      setMostrarRecuperacion(false);
      setHabitosRecuperacion([]);
      setMostrarExito(true);
    }
  }, [completados, mostrarRecuperacion, habitosRecuperacion]);
  /*console.log(
    "habitsRecuperacion",
    habitosRecuperacion,
    "Revisando completados",
    completados,
  );*/
  return {
    mostrarRecuperacion,
    habitosRecuperacion,
    completados,
    setMostrarExito,
    mostrarExito,
  };
}
