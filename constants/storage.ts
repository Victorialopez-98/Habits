import AsyncStorage from "@react-native-async-storage/async-storage";
import { Habit } from "./models";

const HABITS_KEY = "HABITS_DATA";

export async function guardarHabitos(habits: Habit[]) {
  await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
}

export async function cargarHabitos(): Promise<Habit[] | null> {
  const data = await AsyncStorage.getItem(HABITS_KEY);
  return data ? JSON.parse(data) : null;
}
