import React, { useState } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function ListaServicios() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const servicios = [
    { id: 1, nombre: "Lavandería", descripcion: "Servicio de lavado y planchado.", icono: "washing-machine" },
    { id: 2, nombre: "Internet", descripcion: "Conexión rápida y segura.", icono: "wifi" },
    { id: 3, nombre: "Electricidad", descripcion: "Soporte técnico eléctrico.", icono: "flash" },
    { id: 4, nombre: "Mecánica", descripcion: "Mantenimiento vehicular a domicilio.", icono: "car-wrench" },
  ];

  const filtrados = servicios.filter((s) =>
    s.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Servicios</Text>

      {/* Barra de búsqueda */}
      <View style={styles.searchBox}>
        <MaterialCommunityIcons name="magnify" size={20} color="#999" />
        <TextInput
          placeholder="Buscar servicio"
          value={search}
          onChangeText={setSearch}
          style={styles.input}
        />
      </View>

      <FlatList
        data={filtrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ pathname: "/detalle-servicio", params: { id: item.id } })}
          >
            <View style={styles.iconBox}>
              <MaterialCommunityIcons name={item.icono} size={28} color="#3f51b5" />
            </View>
            <View style={styles.info}>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.descripcion}>{item.descripcion}</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={28} color="#999" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  searchBox: {
    flexDirection: "row",
    backgroundColor: "#f2f3f5",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  input: { marginLeft: 8, flex: 1, fontSize: 16 },
  card: {
    backgroundColor: "#f9f9f9",
    padding: 14,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  iconBox: {
    backgroundColor: "#e3e7fd",
    padding: 10,
    borderRadius: 10,
    marginRight: 12,
  },
  info: { flex: 1 },
  nombre: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  descripcion: { fontSize: 14, color: "#555" },
});
