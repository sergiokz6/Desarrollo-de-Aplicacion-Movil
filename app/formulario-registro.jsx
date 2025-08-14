import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Text, TextInput, Button } from "react-native-paper";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import usuarios from "../assets/usuarios.json"; // importa tu archivo JSON
import * as FileSystem from "expo-file-system";

export default function FormularioRegistro() {
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [confirmarClave, setConfirmarClave] = useState("");

  const registrarUsuario = async () => {
    // Validaciones
    if (!nombre || !correo || !clave || !confirmarClave) {
      Alert.alert("Error", "Por favor, completa todos los campos.");
      return;
    }
    if (clave !== confirmarClave) {
      Alert.alert("Error", "Las contraseñas no coinciden.");
      return;
    }
    if (usuarios.some((u) => u.email.toLowerCase() === correo.toLowerCase())) {
      Alert.alert("Error", "Este correo ya está registrado.");
      return;
    }

    // Crear nuevo usuario
    const nuevoUsuario = {
      id: usuarios.length + 1,
      nombre: nombre,
      email: correo,
      telefono: "",
      direccion: "",
      rol: "Usuario",
      clave: clave,
    };

    // Guardar en el archivo JSON (en modo Expo solo persistirá si se usa FileSystem)
    const rutaArchivo = FileSystem.documentDirectory + "usuarios.json";
    const nuevosDatos = [...usuarios, nuevoUsuario];
    await FileSystem.writeAsStringAsync(rutaArchivo, JSON.stringify(nuevosDatos));

    Alert.alert("Éxito", "Usuario registrado correctamente", [
      { text: "OK", onPress: () => router.push("/inicio-sesion") },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Botón de regreso */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <MaterialCommunityIcons name="arrow-left" size={28} color="#333" />
      </TouchableOpacity>

      <Text style={styles.title}>Registro</Text>

      <TextInput
        label="Nombre"
        mode="outlined"
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        label="Correo electrónico"
        mode="outlined"
        style={styles.input}
        value={correo}
        onChangeText={setCorreo}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        label="Contraseña"
        mode="outlined"
        style={styles.input}
        value={clave}
        onChangeText={setClave}
        secureTextEntry
      />
      <TextInput
        label="Confirmar contraseña"
        mode="outlined"
        style={styles.input}
        value={confirmarClave}
        onChangeText={setConfirmarClave}
        secureTextEntry
      />

      <Button
        mode="contained"
        style={styles.button}
        contentStyle={{ paddingVertical: 8 }}
        onPress={registrarUsuario}
      >
        Registrarse
      </Button>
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
  input: {
    marginBottom: 16,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#3f51b5",
    borderRadius: 6,
    marginTop: 16,
  },
});
