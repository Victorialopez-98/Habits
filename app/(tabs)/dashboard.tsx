import { Habit } from "@/constants/models";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import {
  Alert,
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { BarChart, LineChart, PieChart } from "react-native-chart-kit";
import { useHabits } from "../../hooks/useHabits";

import { stylesGraficos } from "../../components/StylesGraficos";

const screenWidth = Dimensions.get("window").width;
// grafico de barras: cantidad de hábitos completados por día de la semana
function getDataBaras(habits: Habit[]) {
  const dias = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const conteo = [0, 0, 0, 0, 0, 0, 0];

  habits.forEach((habit) => {
    (habit.completadoDias ?? []).forEach((fecha: string) => {
      const [year, month, day] = fecha.split("-").map(Number);
      const dia = (new Date(year, month - 1, day).getDay() + 6) % 7;
      conteo[dia]++;
    });
  });

  return {
    labels: dias,
    datasets: [{ data: conteo }],
  };
}
//colores para la torta
function generarColor(index: number) {
  const colores = [
    "#FF6384",
    "#36A2EB",
    "#FFCE56",
    "#4BC0C0",
    "#9966FF",
    "#FF9F40",
    "#2ecc71",
    "#e74c3c",
    "#70bc1a",
    "#9b59b6",
    "#34495e",
    "#f10f9a",
  ];
  return colores[index % colores.length];
}
//saber si aplica
function yaDeberiaContar(habit: Habit, hoy: string) {
  const fechaHoy = new Date();
  const fechaInicio = new Date(habit.fechaCreacion);
  if (fechaInicio > fechaHoy) return false;
  const diasDiferencia = Math.floor(
    (fechaHoy.getTime() - fechaInicio.getTime()) / (1000 * 60 * 60 * 24),
  );

  switch (habit.frecuencia) {
    case "diario":
      return diasDiferencia >= 1;
    case "semanal":
      return diasDiferencia >= 1;
    case "quincenal":
      return diasDiferencia >= 1;
    case "mensual":
      return diasDiferencia >= 1;
    default:
      return false;
  }
}
// grafico de líneas: evolución de la cantidad de hábitos completados a lo largo del dia
function getDataLinea(habits: Habit[]) {
  const mapa: Record<string, number> = {};
  habits.forEach((habit) => {
    (habit.completadoDias ?? []).forEach((fecha: string) => {
      mapa[fecha] = (mapa[fecha] || 0) + 1;
    });
  });
  const fechas = Object.keys(mapa).sort();
  if (fechas.length === 0) {
    return {
      labels: ["sin datos"],
      datasets: [{ data: [0] }],
    };
  }
  return {
    labels: fechas.slice(-7).map((f) => f.slice(5)), // mostrar solo MM-DD
    datasets: [{ data: fechas.slice(-7).map((f) => mapa[f]) }],
  };
}
// grafico de torta: porcentaje de hábitos completados vs no completados
function getDataTorta(habits: Habit[]) {
  const hoy = new Date().toLocaleDateString("en-CA").split("T")[0];
  const filtrados = habits.filter((h) => yaDeberiaContar(h, hoy));
  return filtrados.map((h, index) => {
    const completados = h.completadoDias?.length ?? 0;
    let posibles = 1;
    switch (h.frecuencia) {
      case "diario":
        posibles = 7;
        break;
      case "semanal":
        posibles = 1;
        break;
      case "mensual":
        posibles = 1;
        break;
    }
    const porcentaje = posibles === 0 ? 0 : completados / posibles;
    return {
      name: h.nombre,
      population: porcentaje,
      color: generarColor(index),
      legendFontColor: "#000",
      legendFontSize: 12,
    };
  });
}

export default function Graficos() {
  const { habits } = useHabits(() => {});

  const sinDatos =
    habits.length === 0 ||
    habits.every((h) => (h.completadoDias ?? []).length === 0);

  const dataBaras = getDataBaras(habits);

  const dataLinea = getDataLinea(habits);

  const dataTorta = getDataTorta(habits);

  return (
    <ScrollView>
      <View style={stylesGraficos.container}>
        <View style={{ flexDirection: "row", width: "100%" }}>
          <TouchableOpacity
            style={stylesGraficos.botonReiniciar}
            onPress={async () => {
              Alert.alert(
                "Confirmar",
                "¿Estás seguro de borrar todo el juego?",
                [
                  {
                    text: "Cancelar",
                    style: "cancel",
                  },
                  {
                    text: "Sí, borrar",
                    style: "destructive",
                    onPress: async () => {
                      await AsyncStorage.clear();
                      alert("Juego reiniciado");
                    },
                  },
                ],
              );
            }}
          >
            <Text style={{ color: "white", fontSize: 10 }}>
              {" "}
              Reiniciar el juego{" "}
            </Text>
          </TouchableOpacity>
        </View>
        {sinDatos && (
          <View style={{ marginTop: 20, marginBottom: 20, padding: 10 }}>
            <Text style={stylesGraficos.explicacion}>
              ⚠️ Los datos se verán graficamente con el tiempo, a medida que
              vayas completando hábitos.
            </Text>
          </View>
        )}
        <Text style={stylesGraficos.title}>DashBoard</Text>
        <Text>¿Que días soy mas productivo?</Text>
        <View style={{ alignItems: "center" }}>
          <BarChart
            data={dataBaras}
            width={screenWidth - 20}
            height={220}
            chartConfig={chartConfig}
            yAxisLabel=""
            yAxisSuffix=""
            style={{ borderRadius: 16, marginBottom: 20 }}
          />
        </View>
        <Text>¿He sido constante esta semana?</Text>
        <View style={{ alignItems: "center" }}>
          <LineChart
            data={dataLinea}
            width={screenWidth - 20}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={{ borderRadius: 16, marginBottom: 20 }}
          />
        </View>
        <Text>¿Qué tan constante soy?</Text>
        <View style={{ alignItems: "center" }}>
          <PieChart
            data={dataTorta}
            width={screenWidth - 20}
            height={220}
            chartConfig={chartConfig}
            accessor={"population"}
            backgroundColor={"transparent"}
            paddingLeft={"15"}
            style={{ marginBottom: 20 }}
          />
        </View>
      </View>
      <View style={{ backgroundColor: "#fdfdfdfb" }}>
        <TouchableOpacity
          style={stylesGraficos.botonCerrar}
          onPress={() => router.back()}
        >
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={stylesGraficos.textoBotonCerrar}
          >
            Cerrar Dashboard
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const chartConfig = {
  backgroundGradientFrom: "#fff",
  backgroundGradientTo: "#fff",
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
};
