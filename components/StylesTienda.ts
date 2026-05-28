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

export const stylesTienda = StyleSheet.create({
  modalContainer: {
    flex: 1,
    padding: responsiveFont(10, 12, 18),
    alignItems: "center",
    marginTop: responsiveFont(15, 30, 40),
    backgroundColor: "#fdfdfdfb",
  },
  modalTitle: {
    fontSize: responsiveFont(20, 24, 28),
    fontWeight: "bold",
    marginBottom: responsiveFont(10, 20, 25),
    textAlign: "center",
  },
  modalSubtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: responsiveFont(10, 20, 25),
    fontSize: responsiveFont(12, 14, 16),
  },
  botonAnadirItem: {
    backgroundColor: "#2196F3",
    padding: responsiveFont(10, 12, 18),
    borderRadius: 8,
    alignItems: "center",
    marginBottom: responsiveFont(10, 15, 20),
  },
  textoBoton: {
    color: "white",
    fontWeight: "bold",
    fontSize: responsiveFont(14, 16, 18),
  },
  listaTienda: {
    maxHeight: 300,
    marginBottom: responsiveFont(10, 15, 20),
  },
  textoVacio: {
    textAlign: "center",
    color: "#999",
    fontStyle: "italic",
    marginTop: responsiveFont(10, 20, 25),
  },
  itemTienda: {
    backgroundColor: "white",
    padding: responsiveFont(10, 15, 20),
    borderRadius: responsiveFont(8, 10, 12),
    marginBottom: responsiveFont(8, 10, 15),
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#eee",
  },
  itemComprado: {
    backgroundColor: "#E8F5E8",
    opacity: 0.7,
  },
  itemInfo: {
    flex: 1,
  },
  itemNombre: {
    fontSize: responsiveFont(14, 16, 18),
    fontWeight: "bold",
    marginBottom: responsiveFont(4, 5, 8),
  },
  itemDesc: {
    fontSize: responsiveFont(11, 12, 14),
    color: "#666",
    marginBottom: responsiveFont(4, 5, 8),
  },
  itemCategoria: {
    fontSize: responsiveFont(11, 12, 14),
    color: "#999",
    fontStyle: "italic",
  },
  itemPrecioContainer: {
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  itemPrecio: {
    fontSize: responsiveFont(14, 16, 18),
    fontWeight: "bold",
    color: "#FF9800",
    marginBottom: responsiveFont(6, 8, 10),
  },
  botonDisabled: {
    backgroundColor: "#ccc",
  },
  botonComprar: {
    backgroundColor: "#4CAF50",
    paddingVertical: responsiveFont(5, 6, 8),
    paddingHorizontal: responsiveFont(10, 12, 14),
    borderRadius: responsiveFont(12, 15, 18),
  },
  textoBotonComprar: {
    color: "white",
    fontSize: responsiveFont(11, 12, 14),
    fontWeight: "bold",
  },
  botonCompleta: {
    padding: responsiveFont(8, 12, 16),
    backgroundColor: "#4caf4fa8",
    borderRadius: responsiveFont(8, 10, 12),
  },
  botonCompletado: {
    backgroundColor: "#2196f3",
  },
  botonCerrar: {
    backgroundColor: "#f5f5f5",
    padding: responsiveFont(10, 12, 14),
    borderRadius: responsiveFont(6, 8, 10),
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    marginTop: responsiveFont(15, 30, 40),
  },
  textoBotonCerrar: {
    color: "#666",
    fontWeight: "bold",
  },
});
