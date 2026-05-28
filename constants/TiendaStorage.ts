import AsyncStorage from "@react-native-async-storage/async-storage";

export const guardarRecompensas = async (data: any[]) => {
  await AsyncStorage.setItem("recompensas", JSON.stringify(data));
};

export const cargarRecompensas = async () => {
  const data = await AsyncStorage.getItem("recompensas");
  return data ? JSON.parse(data) : [];
};
