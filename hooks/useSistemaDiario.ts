import { useEffect, useRef } from "react";

//recibir el hader del jugador para que se puedan modificar
export function useSistemaDiario(
  habits: any,
  setHabits: any,
  playerStats: any,
  setPlayerStats: any,
) {
  const yaEjecutadoHoy = useRef(false);
  useEffect(() => {
    if (!playerStats) return;
    if (!habits || habits.length === 0) return;
    const toDay = new Date().toLocaleDateString("en-CA").split("T")[0];
    if (playerStats.ultimaRevisionDia === toDay) return;
    if (yaEjecutadoHoy.current) return;
    yaEjecutadoHoy.current = true;

    //saber si la racha continua o se rompe
    const ayer = new Date();
    ayer.setDate(ayer.getDate() - 1);
    const ayerFin = ayer.toLocaleDateString("en-CA").split("T")[0];

    const anteAyer = new Date(ayer);
    anteAyer.setDate(anteAyer.getDate() - 1);
    const anteAyerStr = anteAyer.toLocaleDateString("en-CA").split("T")[0];
    //no contar el dia domingo.... que ese día sea la excepcion
    const diaAyer = new Date(ayer).getDay(); // 0 = domingo
    const esDomingo = diaAyer === 0;
    //en un nuevo dia los habitos vuelven a false
    setHabits((prev: any) =>
      prev.map((h: any) => ({ ...h, completadoHoy: false })),
    );
    //el sistema recuerda que ya proceso el dia
    setPlayerStats((prev: any) => {
      let nuevasVidas = prev.vidas;
      let nuevaRacha = prev.racha;
      let nuevaRachaDias = [...prev.rachaDias];
      let ultimaFecha = prev.ultimaRachaFecha;
      let bonusVida = false;
      let nuevasMonedas = prev.dinero;

      //busca habitos criticos que no se completaron el dia anterior
      const criticosNoCompletados = habits.filter(
        (
          h: any, //h.esCritico && !(h.completadoDias ?? []).includes(ayerFin),
        ) => {
          if (!h.esCritico) return false;
          // Si el hábito se creó después de ayer, no cuenta
          if (h.fechaCreacion > ayerFin) return false;

          return !(h.completadoDias ?? []).includes(ayerFin);
        },
      );
      //calcula cuantos habitos se completaron el dia anterior para las vidas perdidas
      const completadosAyer = habits.reduce((total: number, h: any) => {
        if ((h.completadoDias ?? []).includes(ayerFin)) {
          return total + 1;
        }
        return total;
      }, 0);
      //si no se completaron habitos criticos se pierde una vida, pero menos el domingo que es la excepcion
      if (!esDomingo && criticosNoCompletados.length > 0) {
        nuevasVidas = Math.max(0, prev.vidas - 1);
      }
      //si se completaron 2 o mas habitos se aumenta la racha sino se rompe
      if (completadosAyer >= 2) {
        if (prev.rachaDias.includes(ayerFin)) {
          return prev;
        }
        if (!prev.ultimaRachaFecha) {
          nuevaRacha = 1;
          nuevaRachaDias = [ayerFin];
        } else if (prev.ultimaRachaFecha === anteAyerStr) {
          nuevaRacha = prev.racha + 1;
          nuevaRachaDias = [...prev.rachaDias, ayerFin];
        } else {
          nuevaRacha = 1;
          nuevaRachaDias = [ayerFin];
        }
        ultimaFecha = ayerFin;
      } else {
        //evita romper la racha si el dia anterior fue domingo y se cumplio el lunes, y el sabado
        if (!esDomingo) {
          nuevaRacha = 0;
        }
      }
      //si acomula 4 rachas seguidas gana 1 bono ya sea 1 vida o 100 monedas
      if (
        nuevaRacha > 0 &&
        nuevaRacha % 4 === 0 &&
        !prev.rachaDias.includes(ayerFin)
      ) {
        bonusVida = true;
        console.log("Se ha acumulado 4 rachas seguidas, activando bono.");
      }
      if (bonusVida) {
        if (prev.vidas < prev.vidaMaxima) {
          nuevasVidas = Math.min(prev.vidaMaxima, prev.vidas + 1);
        } else {
          nuevasMonedas = prev.dinero + 100;
        }
        console.log(
          "Aplicando bono: ",
          bonusVida ? "vida extra" : "100 monedas",
          "Vidas:",
          nuevasVidas,
          "Monedas:",
          nuevasMonedas,
        );
      }

      return {
        ...prev,
        ultimaRevisionDia: toDay,
        racha: nuevaRacha,
        rachaDias: nuevaRachaDias,
        ultimaRachaFecha: ultimaFecha,
        vidas: nuevasVidas,
        dinero: nuevasMonedas,
      };
    });
  }, [playerStats]);
}
