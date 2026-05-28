import { Text, TouchableOpacity, View } from "react-native";
import { Styles } from "./Styles";

type Props = {
  nivel: number;
  experiencia: number;
  experienciaNecesaria: number;

  dinero: number;

  vidas: number;
  vidaMaxima: number;
  racha: number;
  onPressRacha?: () => void;
};
const Header = ({
  experiencia,
  nivel,
  experienciaNecesaria,
  dinero,
  vidas,
  vidaMaxima,
  racha,
  onPressRacha,
}: Props) => {
  return (
    <View style={Styles.statsContainer}>
      <Text style={Styles.title}> Hábitos que te impulsan a avanzar 🎮</Text>
      <Text style={Styles.subtitle}>
        Los hábitos son tareas repetidas regularmente que con el tiempo se
        vuelven automáticos o requieren poco esfuerzo. Para poder alcanzar tus
        sueños, es fundamental construir hábitos que te lleven a ellos. ¡Cada
        hábito completado te acerca más!
      </Text>
      <View style={Styles.statItem}>
        <Text numberOfLines={1} adjustsFontSizeToFit style={Styles.statLabel}>
          {" "}
          Nivel 🆙: {nivel}
        </Text>
      </View>
      <View style={Styles.statItem}>
        <TouchableOpacity onPress={onPressRacha}>
          <Text numberOfLines={1} adjustsFontSizeToFit style={Styles.statLabel}>
            {" "}
            Racha 🔥: {racha}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={Styles.statItem}>
        <Text numberOfLines={1} adjustsFontSizeToFit style={Styles.statLabel}>
          {" "}
          EXP:{" "}
        </Text>
        <View style={Styles.statItem}>
          <View style={Styles.expContainer}>
            <View style={Styles.expBar}>
              <View
                style={[
                  Styles.expProgress,
                  {
                    width: `${(experiencia / experienciaNecesaria) * 100}%`,
                  },
                ]}
              />
            </View>
          </View>
          <Text numberOfLines={1} adjustsFontSizeToFit style={Styles.statLabel}>
            {experiencia}/{experienciaNecesaria}
          </Text>
        </View>
      </View>
      <View style={Styles.statItem}>
        <Text numberOfLines={1} adjustsFontSizeToFit style={Styles.statLabel}>
          {" "}
          Dinero 💰: {dinero}
        </Text>
      </View>
      <View style={Styles.statItem}>
        <Text numberOfLines={1} adjustsFontSizeToFit style={Styles.statLabel}>
          Vidas ❤️: {vidas}/{vidaMaxima}
        </Text>
      </View>
    </View>
  );
};

export default Header;
