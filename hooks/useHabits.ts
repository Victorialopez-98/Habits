import { useEffect, useState } from "react";
import { Habit } from "../constants/models";
import { cargarHabitos, guardarHabitos } from "../constants/storage";
//funciones para calcular estadísticas de hábitos
function sePuedeHoy(habit: Habit) {
  const hoy = new Date().toLocaleDateString("en-CA").split("T")[0];
  const fecha = new Date();
  const diaSemana = fecha.getDay();
  const diaMes = fecha.getDate();

  switch (habit.frecuencia) {
    case "diario":
      return true;
    // Obtener el día de la semana actual (0-6, donde 0 es domingo)
    case "semanal":
      return habit.diasEspecificos?.includes(diaSemana);
    case "quincenal":
      return diaMes === 1 || diaMes === 15;
    case "mensual":
      return habit.diaMes === diaMes;

    default:
      return false;
  }
}
//funcion principal
export function useHabits(
  onCompletar: (
    exp: number,
    dinero: number,
    completadoHoy: number,
    habits: Habit[],
  ) => void,
) {
  const [habits, setHabits] = useState<Habit[]>([]);

  useEffect(() => {
    //aqui mounted permite evitar actualizar el estado si el componente se desmonta antes de que se carguen los habitos
    let mounted = true;
    (async () => {
      const guardados = await cargarHabitos();
      if (!mounted) return;
      //console.log("Habitos cargados storage", guardados);
      const toDay = new Date().toLocaleDateString("en-CA").split("T")[0];
      const base = guardados ?? [];
      const reiniciados = base.map((h) => ({
        ...h,
        completadoHoy: (h.completadoDias ?? []).includes(toDay),
      }));
      setHabits(reiniciados);
      return () => {
        mounted = false;
      };
    })();
  }, []);

  useEffect(() => {
    if (habits.length === 0) return;
    guardarHabitos(habits);
  }, [habits]);

  const completarHabit = (habitId: string) => {
    const hoy = new Date().toLocaleDateString("en-CA").split("T")[0];
    setHabits((prevHabits) =>
      prevHabits.map((habit) => {
        if (habit.id !== habitId) return habit;
        const yaCompletado = (habit.completadoDias ?? []).includes(hoy);
        if (yaCompletado) {
          //console.log("ya estaba completado", habit.completadoDias);
          return { ...habit };
        }
        //console.log("completando habito", habitId);
        // Recompensa
        const dineroGanado = habit.dificultad * 5;
        //contar los ya completados antes de marcar el actual
        const completadosHoy =
          prevHabits.filter((x) => (x.completadoDias ?? []).includes(hoy))
            .length + 1;
        onCompletar(
          habit.experiencia,
          dineroGanado,
          completadosHoy,
          prevHabits,
        );
        //console.log("Antes ", habit.completadoDias);
        const nuevo = {
          ...habit,
          completadoHoy: true,
          completadoDias: [...(habit.completadoDias ?? []), hoy],
        };
        //console.log("Después ", nuevo.completadoDias);
        return nuevo;
      }),
    );
  };
  /*useEffect(() => {
    console.log("Todos los hábitos:", habits);
  }, [habits]);*/

  const agregarHabit = (habit: Habit) => {
    setHabits((prev) => {
      //Hacer que el primer habito creado sea critico, para que el usuario tenga una meta clara desde el principio
      const esPrimerHabit = prev.length === 0;
      const nuevoHabit = {
        ...habit,
        esCritico: esPrimerHabit ? true : habit.esCritico,
      };
      return [...prev, nuevoHabit];
    });
  };

  const editarHabit = (habitActualizado: Habit) => {
    //console.log("id recibido en editar habit", habitActualizado.id);
    //console.log("editando");
    setHabits((prev) => {
      const actualizado = prev.map((h) =>
        h.id === habitActualizado.id
          ? {
              ...h,
              ...habitActualizado,
            }
          : h,
      );
      //console.log("lista despues de editar", actualizado);
      return actualizado;
    });
  };

  const eliminarHabit = (habitId: string) => {
    setHabits((prev) => {
      const updated = prev.filter((h) => h.id !== habitId);
      guardarHabitos(updated);
      return updated;
    });
  };

  const habitsHoy = habits.filter(sePuedeHoy);
  //constantes para los hábitos críticos no cumplidos
  /*
  const hoy = new Date().toLocaleDateString("en-CA").split("T")[0];
  const habitosCriticos = getHabitosCriticos(habits, hoy); */

  return {
    habits,
    habitsHoy,
    //habitosCriticos,
    setHabits,
    completarHabit,
    agregarHabit,
    editarHabit,
    eliminarHabit,
  };
}
