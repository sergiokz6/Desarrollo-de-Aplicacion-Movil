import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text, Switch } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Configuracion() {
  const router = useRouter();
  const [notificaciones, setNotificaciones] = useState(true);

  const opciones = [
    { id: 1, label: "Cuenta", ruta: "/cuenta" },
    { id: 2, label: "Privacidad", ruta: "/privacidad" },
    { id: 3, label: "Seguridad", ruta: "/seguridad" },
    { id: 4, label: "Ayuda", ruta: "/ayuda" },
  ];

  return (
    <View style={styles.container}>
      {/* Botón de regreso */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <MaterialCommunityIcons name="arrow-left" size={28} color="#333" />
      </TouchableOpacity>

      <Text style={styles.title}>Ajustes</Text>

      {/* Opción Cuenta */}
      <TouchableOpacity
        style={styles.option}
        onPress={() => router.push(opciones[0].ruta)}
      >
        <Text style={styles.optionText}>{opciones[0].label}</Text>
        <MaterialCommunityIcons name="chevron-right" size={24} color="#999" />
      </TouchableOpacity>

      {/* Opción Notificaciones */}
      <View style={styles.option}>
        <Text style={styles.optionText}>Notificaciones</Text>
        <Switch
          value={notificaciones}
          onValueChange={setNotificaciones}
          color="#3f51b5"
        />
      </View>

      {/* Otras opciones */}
      {opciones.slice(1).map((opcion) => (
        <TouchableOpacity
          key={opcion.id}
          style={styles.option}
          onPress={() => router.push(opcion.ruta)}
        >
          <Text style={styles.optionText}>{opcion.label}</Text>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#999" />
        </TouchableOpacity>
      ))}

      {/* Botón cerrar sesión */}
      <TouchableOpacity onPress={() => console.log("Cerrar sesión")}>
        <Text style={styles.logout}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
    paddingTop: 60,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    color: "#1c1c1c",
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f7f7f7",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  optionText: {
    fontSize: 16,
    color: "#333",
  },
  logout: {
    marginTop: 40,
    textAlign: "center",
    color: "#3f51b5",
    fontSize: 16,
    fontWeight: "bold",
  },
});
