import Slider from "@react-native-community/slider";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { Habit } from "../constants/models";
import { Styles } from "./Styles";

interface Props {
  onAdd: (habit: Habit) => void;
  onClose: () => void;
  onEdit: (habit: Habit) => void;
  HabitEdit?: Habit | null;
}
export function AddHabitForm({ onAdd, onEdit, HabitEdit, onClose }: Props) {
  const [error, setError] = useState("");
  const [nombre, setNombre] = useState(HabitEdit?.nombre ?? "");
  const [descripcion, setDescripcion] = useState(HabitEdit?.descripcion ?? "");
  const [frecuencia, setFrecuencia] = useState<
    "diario" | "semanal" | "quincenal" | "mensual"
  >(HabitEdit?.frecuencia ?? "diario");
  const [diasEspecificos, setDiasEspecificos] = useState<number[]>(
    HabitEdit?.diasEspecificos ?? [],
  );
  const [dificultad, setDificultad] = useState(HabitEdit?.dificultad ?? 1);
  const [esCritico, setEsCritico] = useState(HabitEdit?.esCritico ?? false);
  const diasSemana = [
    { id: 0, nombre: "Dom" },
    { id: 1, nombre: "Lun" },
    { id: 2, nombre: "Mar" },
    { id: 3, nombre: "Mié" },
    { id: 4, nombre: "Jue" },
    { id: 5, nombre: "Vie" },
    { id: 6, nombre: "Sáb" },
  ];
  //crear habito
  const crearHabit = () => {
    //si hay que editar entra a este if
    if (HabitEdit) {
      onEdit({
        ...HabitEdit,
        nombre,
        descripcion,
        frecuencia,
        diasEspecificos,
        dificultad,
        esCritico,
        diaMes: frecuencia === "mensual" ? new Date().getDate() : undefined,
      });
      //si no es editar entonces lo crea.
    } else {
      const nuevoHabit: Habit = {
        //id unico de milisegundos
        id: Date.now().toString(),
        nombre,
        descripcion,
        dificultad: dificultad,
        experiencia: 10,
        frecuencia,
        diasEspecificos,
        completadoHoy: false,
        esCritico: esCritico,
        completadoDias: [],
        fechaCreacion: new Date().toLocaleDateString("sv-SE").split("T")[0],
        ...(frecuencia === "mensual" && { diaMes: new Date().getDate() }),
      };
      //console.log("nuevo habito creado", nuevoHabit);
      onAdd(nuevoHabit);
      //console.log("id creado", nuevoHabit.id);
    }
    setNombre("");
    setDescripcion("");
    setFrecuencia("diario");
    setDificultad(1);
    setEsCritico(false);
    onClose();
  };
  return (
    <View style={Styles.modalContainer}>
      <View style={Styles.modalContent}>
        <Text style={Styles.modalTitle}>Crear Nuevo Hábito:</Text>
        <TextInput
          style={Styles.input}
          placeholder="Nombre"
          placeholderTextColor="#999"
          value={nombre}
          onChangeText={setNombre}
        />
        <TextInput
          style={Styles.input}
          placeholder="Descripción"
          placeholderTextColor="#999"
          value={descripcion}
          onChangeText={setDescripcion}
        />
        <Text style={Styles.label}>Dificultad: {"⭐".repeat(dificultad)}</Text>
        <Slider
          style={Styles.slider}
          minimumValue={1}
          maximumValue={5}
          step={1}
          value={dificultad}
          onValueChange={setDificultad}
        />
        <Text style={Styles.label}>Frecuencia:</Text>
        <View style={Styles.frecuenciaContainer}>
          {["diario", "semanal", "quincenal", "mensual"].map((freq) => (
            <TouchableOpacity
              key={freq}
              onPress={() =>
                setFrecuencia(
                  freq as "diario" | "semanal" | "quincenal" | "mensual",
                )
              }
              style={[
                Styles.frecuenciaBoton,
                frecuencia === freq && Styles.frecuenciaBotonSeleccionado,
              ]}
            >
              <Text style={Styles.frecuenciaTexto}>{freq}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {/*Selector de dias para frecuencia semanal */}
        {frecuencia === "semanal" && (
          <View>
            <Text style={Styles.label}>Días de la semana:</Text>
            <View style={Styles.diasContainer}>
              {diasSemana.map((dia) => {
                const seleccionado = diasEspecificos.includes(dia.id);
                return (
                  <TouchableOpacity
                    key={dia.id}
                    onPress={() => {
                      if (seleccionado) {
                        setDiasEspecificos(
                          diasEspecificos.filter((d) => d !== dia.id),
                        );
                      } else {
                        setDiasEspecificos([...diasEspecificos, dia.id]);
                      }
                    }}
                    style={[
                      Styles.diaBoton,
                      { backgroundColor: seleccionado ? "#4CAF50" : "#ddd" },
                    ]}
                  >
                    <Text
                      style={[
                        Styles.diaTexto,
                        { color: seleccionado ? "#fff" : "#1f1f1f" },
                      ]}
                    >
                      {dia.nombre}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        <View style={Styles.criticoContainer}>
          <TouchableOpacity
            style={[
              Styles.criticoBoton,
              esCritico && Styles.criticoBotonSeleccionado,
            ]}
            onPress={() => setEsCritico((v) => !v)}
          >
            <Text
              style={[
                Styles.criticoTexto,
                esCritico && Styles.criticoTextoSeleccionado,
              ]}
            >
              ¿Es crítico? ⚡
            </Text>
            <Text style={Styles.criticoDesc}>
              {esCritico
                ? "Si no lo completas, pierdes 1 vida"
                : "Hábito importante con consecuencias"}
            </Text>
          </TouchableOpacity>
        </View>
        {error ? (
          <Text style={{ color: "red", marginBottom: 8 }}>{error}</Text>
        ) : null}
        <View />
        <View style={Styles.modalButtons}>
          <TouchableOpacity
            style={[
              Styles.botonGuardar,
              !nombre.trim() && Styles.botonDisabled,
            ]}
            onPress={crearHabit}
            disabled={!nombre.trim()}
          >
            <Text style={Styles.textoBotonGuardar}>Guardar</Text>
          </TouchableOpacity>
          {/*<Button title="Agregar Hábito" onPress={crearHabit} />*/}
          <TouchableOpacity style={Styles.botonCancelar} onPress={onClose}>
            <Text style={Styles.textoBotonCancelar}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
