import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, TextInput as RNTextInput, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import elementosData from '../assets/elementos.json';

export default function ListaElementos() {
  const router = useRouter();
  const [textoBuscar, setTextoBuscar] = useState('');
  const [elementos, setElementos] = useState(elementosData);

  useEffect(() => {
    if (textoBuscar.trim() === '') {
      setElementos(elementosData);
    } else {
      const filtrados = elementosData.filter(item =>
        item.titulo.toLowerCase().includes(textoBuscar.toLowerCase())
      );
      setElementos(filtrados);
    }
  }, [textoBuscar]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista</Text>

      {/* Barra de búsqueda */}
      <View style={styles.searchContainer}>
        <RNTextInput
          placeholder="Buscar"
          value={textoBuscar}
          onChangeText={setTextoBuscar}
          style={styles.searchInput}
        />
      </View>

      {/* Lista */}
      <FlatList
        data={elementos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Image
              source={{ uri: item.urlImagen }}
              style={styles.itemImage}
              resizeMode="cover"
            />
            <View style={styles.textWrapper}>
              <Text style={styles.itemTitle}>{item.titulo}</Text>
              <Text style={styles.itemDesc}>
                {item.descripcion.length > 30
                  ? item.descripcion.substring(0, 30) + '...'
                  : item.descripcion}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() =>
                router.push({ pathname: "/detalle/[id]", params: { id: item.id } })
              }
            >
              <Text style={styles.actionText}>Acción</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f3f5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 20,
  },
  searchInput: { marginLeft: 8, flex: 1, fontSize: 16 },
  itemContainer: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: 'center',
  },
  itemImage: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
  textWrapper: { flex: 1 },
  itemTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  itemDesc: { fontSize: 14, color: '#555' },
  actionButton: {
    backgroundColor: '#3f51b5',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  actionText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});
