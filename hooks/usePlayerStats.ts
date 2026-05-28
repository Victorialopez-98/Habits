import { cargarPlayer, guardarPlayer } from "@/constants/playerStorage";
import { useEffect, useState } from "react";

const playerInicial = {
  nivel: 1,
  experiencia: 0,
  experienciaNecesaria: 100,

  dinero: 0,

  vidas: 5,
  vidaMaxima: 5,
  racha: 0,
  rachaDias: [] as string[],
  ultimaRachaFecha: null as string | null,
  ultimaRevisionDia: null as string | null,
};

export function usePlayerStats() {
  const [playerStats, setPlayerStats] = useState(playerInicial);
  const [cargado, setCargado] = useState(false);
  //const [ultimaRachaFecha, setUltimaRachaFecha] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const data = await cargarPlayer();
      if (data) {
        setPlayerStats(data);
      }
      setCargado(true);
    })();
  }, []);

  useEffect(() => {
    if (!cargado) return;
    guardarPlayer(playerStats);
  }, [playerStats, cargado]);

  const ganarExp = (cantidad: number, dinner: number) => {
    setPlayerStats((prev) => {
      //experiencia
      let nuevaExperiencia = prev.experiencia + cantidad;
      let nuevoNivel = prev.nivel;
      let nuevaExpNecesaria = prev.experienciaNecesaria;
      while (nuevaExperiencia >= nuevaExpNecesaria) {
        nuevaExperiencia -= nuevaExpNecesaria;
        nuevoNivel += 1;
        nuevaExpNecesaria = Math.floor(nuevaExpNecesaria * 1.5);
      }

      return {
        ...prev,
        nivel: nuevoNivel,
        experiencia: nuevaExperiencia,
        experienciaNecesaria: nuevaExpNecesaria,
        dinero: prev.dinero + dinner,
      };
    });
  };

  return {
    playerStats,
    ganarExp,
    setPlayerStats,
  };
}
