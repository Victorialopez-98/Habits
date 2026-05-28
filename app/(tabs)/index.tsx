import { AddHabitForm } from "@/components/AddHabitForm";
import { CalendarioRacha } from "@/components/CalendarioRacha";
import { Habit } from "@/constants/models";
import { useSistemaDiario } from "@/hooks/useSistemaDiario";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Header from "../../components/Header";
import { Styles } from "../../components/Styles";
import { useHabits } from "../../hooks/useHabits";
import { usePlayerStats } from "../../hooks/usePlayerStats";
import { useRecuperacion } from "../../hooks/useRecuperacion";

export default function Index() {
  const { playerStats, setPlayerStats, ganarExp } = usePlayerStats();
  const {
    habits,
    habitsHoy,
    setHabits,
    completarHabit,
    agregarHabit,
    editarHabit,
    eliminarHabit,
    //habitosCriticos,
  } = useHabits(ganarExp);

  useSistemaDiario(habits, setHabits, playerStats, setPlayerStats);

  const pendientes = habitsHoy.filter((h) => {
    const esta = (h.completadoDias ?? []).includes(
      new Date().toLocaleDateString("en-CA").split("T")[0],
    );
    return !esta;
  });
  //const pendientes = habitsHoy.filter((h) => !h.completadoHoy);
  const completados = habitsHoy.filter((h) => h.completadoHoy);
  const contarHabitsCompletadoHoy = () => {
    return habitsHoy.filter((h) => h.completadoHoy === true).length;
  };
  const completadosHoy = contarHabitsCompletadoHoy();
  const [mostrarCompletados, setMostrarCompletados] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalRachaVisible, setModalRachaVisible] = useState(false);
  const [HabitEdit, setHabitEdit] = useState<Habit | null>(null);
  const guardarEdcion = (habitEditado: Habit) => {
    editarHabit(habitEditado);
    setHabitEdit(null);
    setModalVisible(false);
  };
  //hook de recuperación de vidas
  const {
    mostrarRecuperacion,
    habitosRecuperacion,
    mostrarExito,
    setMostrarExito,
  } = useRecuperacion(
    habits,
    playerStats.vidas,
    playerStats.vidaMaxima,
    setPlayerStats,
  );

  return (
    <View style={Styles.Container}>
      {/*<Button
        title="Reset"
        onPress={async () => {
          await AsyncStorage.clear();
          alert("Storage reiniciado");
        }}
      ></Button>*/}
      <Header
        nivel={playerStats.nivel}
        experiencia={playerStats.experiencia}
        experienciaNecesaria={playerStats.experienciaNecesaria}
        dinero={playerStats.dinero}
        vidas={playerStats.vidas}
        vidaMaxima={playerStats.vidaMaxima}
        racha={playerStats.racha}
        onPressRacha={() => setModalRachaVisible(true)}
      />
      <View style={Styles.botonesAccion}>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={Styles.textbotonesaccion}
          >
            {" "}
            🏠 Agregar Hábitos
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/tienda")}>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={Styles.textbotonesAccion}
          >
            🛒 Tienda
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/dashboard")}>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={Styles.textbotonesAccion}
          >
            📊 Dashboard{" "}
          </Text>
        </TouchableOpacity>
      </View>
      <Modal visible={modalVisible} animationType="slide" transparent={false}>
        <AddHabitForm
          HabitEdit={HabitEdit}
          onAdd={agregarHabit}
          onEdit={guardarEdcion}
          onClose={() => {
            setModalVisible(false);
            setHabitEdit(null);
          }}
        />
      </Modal>
      <Modal visible={modalRachaVisible} animationType="slide" transparent>
        <CalendarioRacha
          onClose={() => setModalRachaVisible(false)}
          rachaDias={playerStats.rachaDias}
        />
      </Modal>
      {/**Modal de recupercion de vidas */}
      {mostrarRecuperacion && (
        <Modal visible={true} animationType="slide" transparent>
          <View style={Styles.modalContainerV}>
            <View style={Styles.modalContentV}>
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                {" "}
                ⚠️ Sin Vidas{" "}
              </Text>
              <Text style={{ marginTop: 10 }}>
                {" "}
                Debes completar 2 habitos para continuar. Tu puedes 💪!!!{" "}
              </Text>
            </View>
            <View style={Styles.modalContentVidas}>
              <ScrollView style={Styles.habitsList}>
                <Text style={Styles.sectionTitleRecup}>
                  Es obligatorio cumplir estos habitos para recuperar vidas:
                </Text>
                {habitosRecuperacion.map((id) => {
                  const h = habits.find((x) => x.id === id);
                  if (!h) return null;
                  return (
                    <View key={h.id}>
                      <Text style={{ fontWeight: "bold" }}>{h.nombre}</Text>
                      <View style={Styles.modalButtons}>
                        <TouchableOpacity
                          style={[
                            Styles.botonCompletarVida,
                            h.completadoHoy && Styles.botonCompletado,
                          ]}
                          onPress={() => completarHabit(h.id)}
                          disabled={h.completadoHoy}
                        >
                          <Text style={Styles.textoBotonCompletar}>
                            {" "}
                            Completar{" "}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })}
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}
      {/*Modal de mensaje de recuperacion */}
      <Modal visible={mostrarExito} animationType="fade" transparent>
        <View style={Styles.modalExitoContainer}>
          <View style={Styles.modalExito}>
            <Text style={{ fontSize: 18, textAlign: "center" }}>
              {" "}
              Genial, bienvenido de vuelta. 🎉 Vidas Recuperadas!{" "}
            </Text>
            <TouchableOpacity
              style={Styles.ContinuarButton}
              onPress={() => setMostrarExito(false)}
            >
              <Text style={{ color: "white" }}>Continuar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <ScrollView style={Styles.habitsList}>
        <Text style={Styles.sectionTitle}>Hábitos de Hoy:</Text>
        {pendientes.length === 0 && (
          <Text style={Styles.textoVacio}>
            Aún no tienes Habitos. ¡Añade los habitos que desees segun tu
            preferencia!... Lo puedes hacer desde *Agregar Hábitos*
          </Text>
        )}
        {pendientes.map((habit) => (
          <View key={habit.id}>
            <Text style={{ fontWeight: "bold" }}>{habit.nombre}</Text>
            <Text>Descripción: {habit.descripcion}</Text>
            <Text>Frecuencia: {habit.frecuencia}</Text>
            <Text>Dificultad: {habit.dificultad}</Text>
            {habit.esCritico && (
              <Text style={{ color: "red", fontWeight: "bold" }}>
                Crítico, si no lo completas pierde 1 vida
              </Text>
            )}
            <Text>
              Estado: {habit.completadoHoy ? "Completado" : "Pendiente"}
            </Text>
            <View style={Styles.modalButtons}>
              <TouchableOpacity
                style={[
                  Styles.botonCompletarr,
                  habit.completadoHoy && Styles.botonCompletado,
                ]}
                onPress={() => completarHabit(habit.id)}
                disabled={habit.completadoHoy}
              >
                <Text style={Styles.textoBotonCompletar}>
                  {habit.completadoHoy ? "✅" : "✅ Completar"}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  Styles.botonCompleta,
                  habit.completadoHoy && Styles.botonCompletado,
                ]}
                onPress={() => {
                  setHabitEdit(habit);
                  setModalVisible(true);
                }}
                disabled={habit.completadoHoy}
              >
                <Text>{habit.completadoHoy ? "✅" : "✏️"}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  Styles.botonCompletare,
                  habit.completadoHoy && Styles.botonCompletado,
                ]}
                onPress={() =>
                  Alert.alert(
                    "Confirmar eliminación",
                    `¿Estás seguro de que quieres eliminar el hábito "${habit.nombre}"?`,
                    [
                      { text: "Cancelar", style: "cancel" },
                      {
                        text: "Eliminar",
                        style: "destructive",
                        onPress: () => eliminarHabit(habit.id),
                      },
                    ],
                  )
                }
                disabled={habit.completadoHoy}
              >
                <Text>{habit.completadoHoy ? "✅" : "🗑"}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
      <View>
        <ScrollView>
          <TouchableOpacity
            onPress={() => setMostrarCompletados((prev) => !prev)}
            style={{ padding: 10 }}
          >
            <Text>
              {mostrarCompletados
                ? "- Ocultar completados"
                : `+ Mostrar completados (${completados.length})`}
            </Text>
          </TouchableOpacity>

          {mostrarCompletados &&
            completados.map((habit) => (
              <View
                key={habit.id}
                style={{ opacity: 0.5, marginTop: 10, padding: 6 }}
              >
                <Text>{habit.nombre}</Text>
                <Text>{habit.frecuencia}</Text>
                {habit.esCritico && (
                  <Text style={{ color: "red", fontWeight: "bold" }}>
                    Crítico
                  </Text>
                )}
              </View>
            ))}
        </ScrollView>
      </View>
    </View>
  );
}
