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

export const Styles = StyleSheet.create({
  //container general para toda la app
  Container: {
    flex: 1,
    padding: responsiveFont(10, 14, 18),
    backgroundColor: "#f5f5f5",
  },
  //estilos de header y stats
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "white",
    padding: responsiveFont(10, 14, 18),
    borderRadius: responsiveFont(8, 10, 12),
    marginBottom: responsiveFont(10, 14, 18),
    flexWrap: "wrap",
  },
  title: {
    fontSize: responsiveFont(18, 22, 28),
    fontWeight: "bold",
    textAlign: "center",
    marginTop: responsiveFont(12, 16, 20),
    color: "#333",
    marginBottom: responsiveFont(10, 14, 18),
  },
  subtitle: {
    fontSize: responsiveFont(11, 13, 16),
    textAlign: "center",
    marginBottom: responsiveFont(16, 20, 20),
    color: "#666",
  },
  statItem: {
    alignItems: "center",
    minWidth: responsiveFont(30, 50, 100),
    marginBottom: responsiveFont(8, 10, 12),
  },
  statLabel: {
    fontSize: responsiveFont(11, 12, 14),
    color: "#666",
    marginBottom: responsiveFont(4, 6, 8),
  },
  expContainer: {
    alignItems: "center",
    width: responsiveFont(50, 100, 150),
  },
  expBar: {
    width: "100%",
    height: responsiveFont(4, 6, 8),
    backgroundColor: "#e0e0e0",
    borderRadius: 3,
    marginBottom: responsiveFont(2, 3, 4),
    overflow: "hidden",
  },
  expProgress: {
    height: "100%",
    backgroundColor: "#4CAF50",
    borderRadius: responsiveFont(3, 4, 5),
  },
  //estilos de botones de acción
  botonesAccion: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    backgroundColor: "#0c64ac",
    paddingVertical: responsiveFont(8, 12, 16),
    borderTopWidth: 1,
    borderTopColor: "#4596e2",
    gap: responsiveFont(8, 10, 12),
  },
  textbotonesaccion: {
    color: "white",
    fontWeight: "bold",
    fontSize: responsiveFont(10, 11, 12),
  },
  textbotonesAccion: {
    color: "white",
    fontSize: responsiveFont(10, 11, 12),
  },
  // estilos para el modal de crear hábito
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "fdfdfdfb",
    padding: responsiveFont(5, 10, 20),
  },
  modalContent: {
    padding: responsiveFont(10, 20, 20),
    borderRadius: responsiveFont(8, 10, 12),
    width: "100%",
    maxWidth: responsiveFont(300, 400, 500),
    backgroundColor: "#fffffff5", //nuevo
  },
  modalTitle: {
    fontSize: responsiveFont(16, 18, 20),
    fontWeight: "bold",
    marginBottom: responsiveFont(10, 14, 18),
    textAlign: "center",
  },
  //modal recuperacion de vidas
  modalContainerV: {
    flex: 1,
    backgroundColor: "rgb(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContentV: {
    backgroundColor: "white",
    padding: responsiveFont(10, 20, 30),
    borderRadius: responsiveFont(8, 10, 12),
    width: "80%",
  },
  modalContentVidas: {
    backgroundColor: "white",
    padding: responsiveFont(10, 20, 30),
    width: "80%",
    height: "40%",
    alignItems: "center",
    marginTop: responsiveFont(10, 20, 30),
  },
  CompletarHabitsV: {
    backgroundColor: "#ff6b6b",
    padding: responsiveFont(10, 15, 20),
    borderRadius: responsiveFont(6, 8, 10),
    marginTop: responsiveFont(10, 15, 20),
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: responsiveFont(10, 15, 20),
    borderRadius: responsiveFont(6, 8, 10),
    marginBottom: responsiveFont(10, 14, 18),
    fontSize: responsiveFont(14, 16, 18),
  },
  label: {
    fontSize: responsiveFont(14, 16, 18),
    marginBottom: responsiveFont(10, 14, 18),
    fontWeight: "bold",
  },
  //modal recuperacion mensaje de éxito
  modalExitoContainer: {
    flex: 1,
    backgroundColor: "rgb(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalExito: {
    backgroundColor: "white",
    alignItems: "center",
    padding: responsiveFont(10, 20, 30),
    borderRadius: responsiveFont(8, 10, 12),
  },
  ContinuarButton: {
    marginTop: responsiveFont(10, 15, 20),
    backgroundColor: "#4CAF50",
    padding: responsiveFont(10, 15, 20),
    borderRadius: responsiveFont(6, 8, 10),
  },
  //dias de la semana
  diasContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: responsiveFont(10, 14, 18),
  },
  diaBoton: {
    padding: responsiveFont(6, 8, 10),
    borderRadius: responsiveFont(6, 8, 10),
    borderWidth: 1,
    borderColor: "#ddd",
    width: "13%",
    alignItems: "center",
    marginBottom: responsiveFont(10, 14, 18),
  },
  diaBotonSeleccionado: {
    backgroundColor: "#4CAF50",
    borderColor: "#4CAF50",
  },
  diaTexto: {
    fontSize: responsiveFont(10, 11, 12),
    fontWeight: "bold",
  },
  //frecuencia de habitos
  frecuenciaContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: responsiveFont(10, 14, 18),
  },
  frecuenciaBoton: {
    padding: responsiveFont(8, 12, 16),
    borderRadius: responsiveFont(6, 8, 10),
    borderWidth: 1,
    borderColor: "#95d0e7",
    width: "48%",
    alignItems: "center",
    marginBottom: responsiveFont(8, 10, 12),
  },
  frecuenciaBotonSeleccionado: {
    backgroundColor: "#2196F3",
    borderColor: "#2196F3",
  },
  frecuenciaTexto: {
    color: "#1f1f1f",
    fontWeight: "bold",
    fontSize: responsiveFont(10, 12, 14), //nuevo
  },
  slider: {
    width: "100%",
    height: responsiveFont(30, 40, 50),
    marginBottom: responsiveFont(10, 14, 18),
  },
  //estilos para habitos criticos
  criticoContainer: {
    marginBottom: responsiveFont(10, 14, 18),
  },
  criticoBoton: {
    padding: responsiveFont(10, 15, 20),
    borderRadius: responsiveFont(6, 8, 10),
    borderWidth: 2,
    borderColor: "#ff6b6b",
    backgroundColor: "#fff5f5",
    alignItems: "center",
  },
  criticoBotonSeleccionado: {
    borderColor: "#f57b85",
    backgroundColor: "#f8e4e4",
  },
  criticoTexto: {
    fontSize: responsiveFont(12, 14, 16),
    fontWeight: "bold",
    color: "#ff6b6b",
  },
  criticoTextoSeleccionado: {
    color: "#ff4757",
  },
  criticoDesc: {
    fontSize: responsiveFont(10, 11, 14),
    color: "#ff6b6b",
    textAlign: "center",
    marginTop: 5,
  },
  //botones de modal
  modalButtons: {
    flexDirection: "row",
    marginTop: responsiveFont(10, 12, 14),
    gap: 10,
  },
  botonCancelar: {
    padding: responsiveFont(10, 15, 20),
    borderRadius: responsiveFont(6, 8, 10),
    borderWidth: 1,
    borderColor: "#ffffff",
    flex: 1,
    alignItems: "center",
  },
  textoBotonCancelar: {
    color: "#666",
    fontWeight: "bold",
  },
  botonGuardar: {
    padding: responsiveFont(10, 15, 20),
    borderRadius: responsiveFont(6, 8, 10),
    backgroundColor: "#2196F3",
    flex: 1,
    alignItems: "center",
  },
  textoBotonGuardar: {
    color: "white",
    fontWeight: "bold",
    fontSize: responsiveFont(10, 12, 14), //nuevo
  },
  botonDisabled: {
    backgroundColor: "#ccc",
  },
  //nada cambiado para ajustar a las pantallas
  botonCompletar: {
    backgroundColor: "#2196F3",
    paddingVertical: responsiveFont(8, 12, 16),
    paddingHorizontal: responsiveFont(12, 15, 20),
    borderRadius: responsiveFont(10, 20, 30),
  },
  botonCompletarr: {
    padding: responsiveFont(8, 12, 16),
    backgroundColor: "#ffc107ef",
    borderRadius: responsiveFont(6, 8, 10),
  },
  botonCompletarVida: {
    padding: responsiveFont(8, 12, 16),
    backgroundColor: "#ff2c07ef",
    borderRadius: responsiveFont(8, 10, 12),
  },
  botonCompleta: {
    padding: responsiveFont(8, 12, 16),
    backgroundColor: "#4caf4fa8",
    borderRadius: responsiveFont(8, 10, 12),
  },
  botonCompletare: {
    padding: responsiveFont(8, 12, 16),
    backgroundColor: "#f44336c9",
    borderRadius: responsiveFont(8, 10, 12),
  },
  botonCompletado: {
    backgroundColor: "#2196f3",
  },
  textoBotonCompletar: {
    color: "white",
    fontWeight: "bold",
  },
  // lista de habitos
  habitsList: {
    flex: 1,
    marginTop: responsiveFont(10, 14, 18),
  },
  sectionTitle: {
    fontSize: responsiveFont(12, 16, 18),
    fontWeight: "bold",
    marginBottom: responsiveFont(10, 12, 14),
  },
  textoVacio: {
    textAlign: "center",
    color: "#999",
    fontStyle: "italic",
    marginTop: responsiveFont(10, 20, 25),
  },
  sectionTitleRecup: {
    fontSize: responsiveFont(10, 12, 14),
    fontWeight: "bold",
    marginBottom: responsiveFont(10, 12, 14),
    textAlign: "center",
    color: "#520d01",
  },
  // estilos para la racha de habitos
  containerracha: {
    flex: 1,
    backgroundColor: "rgb(0,0,0,0.3)",
    alignItems: "center",
  },
  contracha: {
    backgroundColor: "#fff",
    padding: responsiveFont(10, 20, 30),
    borderRadius: responsiveFont(8, 10, 15),
    width: "95%",
    marginTop: responsiveFont(10, 20, 30),
  },
  textotitle: {
    fontSize: responsiveFont(12, 14, 16),
    fontWeight: "bold",
  },
  calendario: {
    marginVertical: responsiveFont(10, 15, 20),
  },
  botonclose: {
    color: "red",
    textAlign: "center",
  },
  diassemanas: {
    marginTop: responsiveFont(10, 15, 20),
  },
  dias: {
    width: responsiveFont(30, 50, 80),
    height: responsiveFont(30, 50, 80),
    borderRadius: responsiveFont(6, 8, 10),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eee",
  },
  semana: {
    flexDirection: "row",
    marginBottom: responsiveFont(10, 15, 20),
    justifyContent: "space-between",
  },
});
