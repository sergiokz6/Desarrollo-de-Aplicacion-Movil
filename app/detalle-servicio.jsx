import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text, Button } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function DetalleServicio() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const servicios = [
    { id: 1, nombre: "Lavandería", descripcion: "Servicio de lavado y planchado.", icono: "washing-machine" },
    { id: 2, nombre: "Internet", descripcion: "Conexión rápida y segura.", icono: "wifi" },
    { id: 3, nombre: "Electricidad", descripcion: "Soporte técnico eléctrico.", icono: "flash" },
    { id: 4, nombre: "Mecánica", descripcion: "Mantenimiento vehicular a domicilio.", icono: "car-wrench" },
  ];

  const servicio = servicios.find((s) => s.id.toString() === id);

  if (!servicio) {
    return (
      <View style={styles.container}>
        <Text>Servicio no encontrado</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Botón atrás */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <MaterialCommunityIcons name="arrow-left" size={28} color="#333" />
      </TouchableOpacity>

      {/* Icono */}
      <View style={styles.iconBox}>
        <MaterialCommunityIcons name={servicio.icono} size={80} color="#fff" />
      </View>

      {/* Nombre y descripción */}
      <Text style={styles.title}>{servicio.nombre}</Text>
      <Text style={styles.descripcion}>{servicio.descripcion}</Text>

      {/* Botón de acción */}
      <Button
        mode="contained"
        style={styles.button}
        contentStyle={{ paddingVertical: 8 }}
        onPress={() => console.log("Contratar servicio:", servicio.nombre)}
      >
        Contratar
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 24, paddingTop: 60 },
  backButton: { position: "absolute", top: 50, left: 20, zIndex: 10 },
  iconBox: {
    backgroundColor: "#3f51b5",
    borderRadius: 20,
    padding: 40,
    alignSelf: "center",
    marginBottom: 32,
  },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 8, color: "#1c1c1c" },
  descripcion: { fontSize: 16, color: "#555", marginBottom: 40 },
  button: { backgroundColor: "#3f51b5", borderRadius: 8 },
});
