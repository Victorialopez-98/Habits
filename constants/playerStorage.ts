import AsyncStorage from "@react-native-async-storage/async-storage";

export const PLAYER_KEY = "PLAYER_STATS";

export async function guardarPlayer(player: any) {
  await AsyncStorage.setItem(PLAYER_KEY, JSON.stringify(player));
}

export async function cargarPlayer() {
  const data = await AsyncStorage.getItem(PLAYER_KEY);
  return data ? JSON.parse(data) : null;
}
