import { Dimensions, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");
const responsiveFont = (
  small: number,
  medium: number,
  large: number,
): number => {
  if (width < 360) return small;
  if (width < 768) return medium;
  return large;
};

export const stylesGraficos = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: responsiveFont(15, 30, 40),
    backgroundColor: "#fdfdfdfb",
  },
  botonReiniciar: {
    marginLeft: "auto",
    backgroundColor: "#f44336",
    borderRadius: responsiveFont(8, 10, 12),
  },
  explicacion: {
    color: "#f07816fb",
    fontSize: responsiveFont(12, 14, 16),
    textAlign: "center",
  },
  botonCerrar: {
    backgroundColor: "#f5f5f5",
    padding: responsiveFont(10, 12, 14),
    borderRadius: responsiveFont(6, 8, 10),
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    marginTop: responsiveFont(15, 30, 40),
    marginBottom: responsiveFont(15, 30, 40),
  },
  textoBotonCerrar: {
    color: "#666",
    fontWeight: "bold",
  },
  title: {
    fontSize: responsiveFont(18, 24, 30),
    fontWeight: "bold",
    marginBottom: responsiveFont(10, 15, 20),
    marginTop: responsiveFont(10, 15, 20),
  },
});
