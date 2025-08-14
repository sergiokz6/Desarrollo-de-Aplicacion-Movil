import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import usuarios from '../assets/usuarios.json'; // Ajusta la ruta según tu proyecto

export default function InicioSesion() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Buscar usuario por email
    const usuarioEncontrado = usuarios.find(
      (u) => u.email.trim().toLowerCase() === email.trim().toLowerCase()
    );

    // Validaciones
    if (!usuarioEncontrado) {
      Alert.alert('Error', 'El usuario no existe.');
      return;
    }

    if (usuarioEncontrado.clave !== password) {
      Alert.alert('Error', 'Datos de acceso incorrectos.');
      return;
    }

    // Inicio de sesión correcto
    Alert.alert('Éxito', `Bienvenido, ${usuarioEncontrado.nombre}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido</Text>
      <Text style={styles.subtitle}>Inicia sesión para continuar</Text>

      <TextInput
        placeholder="Correo electrónico"
        mode="flat"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        left={<TextInput.Icon icon="email" />}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Contraseña"
        mode="flat"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        left={<TextInput.Icon icon="lock" />}
        secureTextEntry
      />

      <TouchableOpacity>
        <Text style={styles.forgot}>¿Olvidaste tu contraseña?</Text>
      </TouchableOpacity>

      <Button
        mode="contained"
        style={styles.button}
        contentStyle={styles.buttonContent}
        onPress={handleLogin}
      >
        Iniciar Sesión
      </Button>

      <Text style={styles.or}>o continúa con</Text>

      <View style={styles.socialContainer}>
        <TouchableOpacity
          style={styles.socialButton}
          onPress={() => console.log('Google')}
        >
          <MaterialCommunityIcons name="google" size={22} color="#DB4437" />
          <Text style={styles.socialText}>Google</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.socialButton}
          onPress={() => console.log('Apple')}
        >
          <MaterialCommunityIcons name="apple" size={22} color="#000" />
          <Text style={styles.socialText}>Apple</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
    color: '#1c1c1c',
  },
  subtitle: {
    fontSize: 16,
    color: '#6c6c6c',
    marginBottom: 32,
    textAlign: 'center',
  },
  input: {
    marginBottom: 12,
    backgroundColor: 'transparent',
  },
  forgot: {
    textAlign: 'right',
    color: '#007aff',
    marginBottom: 24,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#3f51b5',
    borderRadius: 6,
    marginBottom: 24,
  },
  buttonContent: {
    paddingVertical: 10,
  },
  or: {
    textAlign: 'center',
    color: '#888',
    marginBottom: 16,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ddd',
    borderWidth: 1,
    padding: 12,
    borderRadius: 6,
    flex: 0.48,
    backgroundColor: '#fff',
  },
  socialText: {
    marginLeft: 10,
    fontSize: 15,
    color: '#333',
  },
});
