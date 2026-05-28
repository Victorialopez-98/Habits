import { Text, TouchableOpacity, View } from "react-native";
import { Calendar } from "react-native-calendars";
import { Styles } from "./Styles";

interface Props {
  onClose: () => void;
  rachaDias: string[];
}
export function CalendarioRacha({ onClose, rachaDias }: Props) {
  //convertir el array de completado dias a formato de calendario de react
  const markedDate: Record<string, any> = {};
  rachaDias.forEach((fecha) => {
    markedDate[fecha] = {
      customStyle: {
        container: { backgroundColor: "transparent" },
        text: { fontSize: 18 },
      },
      customText: "🔥",
    };
  });
  return (
    <View style={Styles.containerracha}>
      <View style={Styles.contracha}>
        <Text style={Styles.textotitle}>Racha del mes</Text>
        <Calendar
          markingType="custom"
          markedDates={markedDate}
          dayComponent={({ date, marking }) => {
            return (
              <View style={{ alignItems: "center" }}>
                <Text>{date?.day}</Text>
                {(marking as any)?.customText && (
                  <Text style={{ fontSize: 16 }}>
                    {(marking as any)?.customText}
                  </Text>
                )}
              </View>
            );
          }}
        />
        <TouchableOpacity onPress={onClose}>
          <Text style={Styles.botonclose}>Cerrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
