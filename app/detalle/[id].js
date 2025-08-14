import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import elementosData from '../../assets/elementos.json';

export default function DetalleElemento() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  // Buscar elemento en el JSON
  const idParam = Array.isArray(id) ? id[0] : id;
  const elemento = elementosData.find(e => String(e.id) === String(idParam).trim());

  if (!elemento) {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Elemento no encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Flecha de retroceso */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <MaterialCommunityIcons name="arrow-left" size={28} color="#333" />
      </TouchableOpacity>

      {/* Imagen del elemento */}
      <Image
        source={{ uri: elemento.urlImagen }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Título y descripción */}
      <Text style={styles.title}>{elemento.titulo}</Text>
      <Text style={styles.description}>{elemento.descripcion}</Text>

      {/* Botón de acción */}
      <Button
        mode="contained"
        style={styles.button}
        contentStyle={{ paddingVertical: 8 }}
        onPress={() => console.log(`Acción para ${elemento.titulo}`)}
      >
        Acción
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    padding: 24,
    paddingTop: 60,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
    color: '#1c1c1c',
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#3f51b5',
    borderRadius: 8,
  },
});
