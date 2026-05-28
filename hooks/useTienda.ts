import { useEffect, useState } from "react";
import { guardarPlayer } from "../constants/playerStorage";
import {
  cargarRecompensas,
  guardarRecompensas,
} from "../constants/TiendaStorage";

export function useTienda(playerStats: any, setPlayerStats: any) {
  //Validar que la recompenza sea mayor o igual a 100 monedas
  const [recompensas, setRecompensas] = useState<any[]>([]);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [editandoId, setEditandoId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const guardadas = await cargarRecompensas();
      setRecompensas(guardadas);
    })();
  }, []);
  const editarRecompensa = (item: any) => {
    if (item.comprado) return; //  no permitir editar
    setNombre(item.nombre);
    setDescripcion(item.descripcion);
    setPrecio(item.precio.toString());
    setEditandoId(item.id);
  };
  const guardarRecompensa = () => {
    const precioNumero = Number(precio);

    if (precioNumero < 50) {
      alert("El precio debe ser al menos de 50 monedas.");
      return;
    }
    if (editandoId) {
      // ✏️ EDITAR
      const actualizadas = recompensas.map((r) =>
        r.id === editandoId
          ? {
              ...r,
              nombre,
              descripcion,
              precio: precioNumero,
            }
          : r,
      );
      setRecompensas(actualizadas);
      setEditandoId(null);
    } else {
      const nuevaRecompensa = {
        id: Date.now().toString(),
        nombre,
        descripcion,
        precio: precioNumero,
        comprado: false,
      };
      setRecompensas((prev) => [...prev, nuevaRecompensa]);
    }

    // Limpiar los campos después de guardar
    setNombre("");
    setDescripcion("");
    setPrecio("");
  };
  //Validar que el usuario tenga suficiente dinero para comprar la recompensa
  const comprarRecompensa = (id: string) => {
    const recompensa = recompensas.find((r) => r.id === id);
    if (!recompensa) return;
    if (recompensa.comprado) return;

    // validar primero
    if (playerStats.dinero < recompensa.precio) {
      alert("No tienes suficiente dinero");
      return;
    }

    // actualizar dinero
    setPlayerStats((prev: any) => {
      const actualizado = {
        ...prev,
        dinero: prev.dinero - recompensa.precio,
      };

      guardarPlayer(actualizado);
      return actualizado;
    });

    // SOLO si pasa la validación
    const actualizadas = recompensas.map((r) =>
      r.id === id ? { ...r, comprado: true } : r,
    );

    setRecompensas(actualizadas);
  };

  useEffect(() => {
    if (recompensas.length > 0) {
      guardarRecompensas(recompensas);
    }
  }, [recompensas]);
  return {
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
  };
}
