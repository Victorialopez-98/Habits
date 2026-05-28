export type Habit = {
  id: string;
  nombre: string;
  descripcion: string;
  dificultad: number;
  experiencia: number;

  frecuencia: "diario" | "semanal" | "quincenal" | "mensual";

  completadoHoy: boolean;
  completadoDias: string[];
  fechaCreacion: string;
  esCritico: boolean;
  diasEspecificos: number[];
  diaMes?: number;
};

export type PlayerStats = {
  nivel: number;
  experiencia: number;
  experienciaNecesaria: number;

  dinero: number;

  vidas: number;
  vidaMaxima: number;

  racha: number;
  rachaDias: string[];
};
