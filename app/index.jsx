import React from 'react';
import { ScrollView, View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Index() {
  const router = useRouter();

  const screens = [
    { title: 'Autor', icon: 'account', color: '#48b82eff', path: '/autor' },
    { title: 'Inicio de Sesión', icon: 'login', color: '#ff5e5b', path: '/inicio-sesion' },
    { title: 'Pantalla Principal', icon: 'view-dashboard', color: '#5b9dff', path: '/pantalla-principal' },
    { title: 'Lista de Elementos', icon: 'format-list-bulleted', color: '#fca311', path: '/lista-elementos' },
    { title: 'Detalle de Elemento', icon: 'file-document-outline', color: '#6a4c93', path: '/detalle-elemento' },
    { title: 'Formulario de Registro', icon: 'form-select', color: '#28b5b5', path: '/formulario-registro' },
    { title: 'Configuración', icon: 'cog', color: '#6c757d', path: '/configuracion' },
    { title: 'Perfil de Usuario', icon: 'account-circle', color: '#3d348b', path: '/perfil-usuario' },
    { title: 'Lista de Servicios', icon: 'tools', color: '#2a9d8f', path: '/lista-servicios' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Pantallas</Text>
      {screens.map((screen, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.card, { borderLeftColor: screen.color }]}
          onPress={() => router.push(screen.path)}
        >
          <MaterialCommunityIcons name={screen.icon} size={32} color={screen.color} />
          <Text style={styles.cardText}>{screen.title}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: '#eef2f3',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderLeftWidth: 6,
    borderRadius: 10,
    padding: 16,
    marginBottom: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardText: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 15,
    color: '#333',
  },
});
