import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import usuarios from "../assets/usuarios.json";

export default function DetalleUsuario() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const usuario = usuarios.find((u) => u.id.toString() === id);

  if (!usuario) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Usuario no encontrado</Text>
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
      <View style={styles.avatar}>
        <MaterialCommunityIcons name="account-circle" size={100} color="#3f51b5" />
      </View>

      {/* Datos */}
      <Text style={styles.name}>{usuario.nombre}</Text>
      <Text style={styles.email}>{usuario.email}</Text>
      <Text style={styles.info}>📞 {usuario.telefono}</Text>
      <Text style={styles.info}>📍 {usuario.direccion}</Text>
      <Text style={styles.info}>💼 {usuario.rol}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20, paddingTop: 60, alignItems: "center" },
  backButton: { position: "absolute", top: 50, left: 20 },
  avatar: { marginBottom: 16 },
  name: { fontSize: 22, fontWeight: "700", color: "#1c1c1c", marginBottom: 4 },
  email: { fontSize: 16, color: "#777", marginBottom: 12 },
  info: { fontSize: 16, color: "#333", marginBottom: 6 },
  error: { fontSize: 18, color: "red" },
});
