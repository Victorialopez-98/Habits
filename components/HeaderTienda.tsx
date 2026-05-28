import { Text, View } from "react-native";
import { Styles } from "./Styles";

type Props = {
  dinero: number;
};
const HeaderTienda = ({ dinero }: Props) => {
  return (
    <View style={Styles.statsContainer}>
      {/**
      <View style={Styles.statItem}>
        <Text style={Styles.statLabel}>Todos los Hábitos: {habits.length}</Text>
      </View>  */}
      <View style={Styles.statItem}>
        <Text numberOfLines={1} adjustsFontSizeToFit style={Styles.statLabel}>
          {" "}
          Dinero Disponible 💰: ${dinero}
        </Text>
      </View>
    </View>
  );
};

export default HeaderTienda;
