import { stylesTienda } from "@/components/StylesTienda";
import { usePlayerStats } from "@/hooks/usePlayerStats";
import { useTienda } from "@/hooks/useTienda";
import { router } from "expo-router";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import HeaderTienda from "../../components/HeaderTienda";
export default function Tienda() {
  const { playerStats, setPlayerStats } = usePlayerStats();
  const {
    recompensas,
    nombre,
    setNombre,
    descripcion,
    setDescripcion,
    precio,
    setPrecio,
    guardarRecompensa,
    comprarRecompensa,
    editarRecompensa,
  } = useTienda(playerStats, setPlayerStats);

  return (
    <View style={stylesTienda.modalContainer}>
      <View>
        <Text style={stylesTienda.modalTitle}>🛍️ Tu Tienda Personal</Text>
        <Text style={stylesTienda.modalSubtitle}>
          Tus monedas representan el fruto de tu disciplina. Sé sincero contigo
          mismo y elige una recompensa que realmente quieras. Disfrútala cuando
          tus hábitos te hayan llevado hasta ella.
        </Text>
        <HeaderTienda dinero={playerStats.dinero} />
        <View style={stylesTienda.itemPrecio}>
          <TextInput
            placeholder="Nombre"
            placeholderTextColor="#999"
            value={nombre}
            onChangeText={setNombre}
          />
          <TextInput
            placeholder="Descripción"
            placeholderTextColor="#999"
            value={descripcion}
            onChangeText={setDescripcion}
          />
          <TextInput
            placeholder="Precio (mínimo $50)"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={precio}
            onChangeText={setPrecio}
          />
          {/* Botón para añadir nuevo ítem */}
          <TouchableOpacity
            style={stylesTienda.botonAnadirItem}
            onPress={guardarRecompensa}
          >
            <Text style={stylesTienda.textoBoton}>+ Añadir Mi Recompensa</Text>
          </TouchableOpacity>
        </View>

        {/* Lista de ítems de la tienda */}
        <ScrollView style={stylesTienda.listaTienda}>
          {recompensas.length === 0 && (
            <Text style={stylesTienda.textoVacio}>
              Aún no tienes recompensas. ¡Añade algunas!
            </Text>
          )}
          {recompensas.map((item) => (
            <View
              key={item.id}
              style={[stylesTienda.itemTienda, stylesTienda.itemComprado]}
            >
              <View style={stylesTienda.itemInfo}>
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  style={stylesTienda.itemNombre}
                >
                  {item.nombre}
                </Text>
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  style={stylesTienda.itemDesc}
                >
                  {item.descripcion}
                </Text>
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  style={stylesTienda.itemCategoria}
                >
                  {item.precio} 💰
                </Text>
              </View>
              <View style={stylesTienda.itemPrecioContainer}>
                <TouchableOpacity
                  style={[
                    stylesTienda.botonComprar,
                    item.comprado && stylesTienda.botonDisabled,
                  ]}
                  onPress={() => comprarRecompensa(item.id)}
                  disabled={item.comprado}
                >
                  <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    style={stylesTienda.textoBotonComprar}
                  >
                    {item.comprado ? "✅ Comprado" : "Comprar"}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    stylesTienda.botonCompleta,
                    item.comprado && stylesTienda.botonCompletado,
                  ]}
                  onPress={() => editarRecompensa(item)}
                  disabled={item.comprado}
                >
                  <Text>{item.comprado ? "✅" : "✏️"}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
          <TouchableOpacity
            style={stylesTienda.botonCerrar}
            onPress={() => router.back()}
          >
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              style={stylesTienda.textoBotonCerrar}
            >
              Cerrar Tienda
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}
