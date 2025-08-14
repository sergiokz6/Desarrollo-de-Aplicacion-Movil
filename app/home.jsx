  import React, { useState, useEffect } from 'react';
  import { View, StyleSheet, Image, TouchableOpacity, FlatList, TextInput as RNTextInput } from 'react-native';
  import { Text, Button } from 'react-native-paper';
  import { MaterialCommunityIcons } from '@expo/vector-icons';
  import elementosData from '../assets/elementos.json';

  export default function Home() {
    const [activeTab, setActiveTab] = useState('Inicio');
    const [elementos, setElementos] = useState(elementosData);
    const [textoBuscar, setTextoBuscar] = useState('');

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

    const toggleMostrar = (id) => {
      const nuevosElementos = elementos.map(item =>
        item.id === id ? { ...item, mostrarTodo: !item.mostrarTodo } : item
      );
      setElementos(nuevosElementos);
    };

    return (
      <View style={styles.container}>
        <Text style={styles.title}>Home</Text>

        {/* Tabs */}
        <View style={styles.tabs}>
          <Button
            mode={activeTab === 'Inicio' ? 'contained' : 'outlined'}
            onPress={() => setActiveTab('Inicio')}
            style={styles.tabButton}
          >
            Inicio
          </Button>
          <Button
            mode={activeTab === 'Buscar' ? 'contained' : 'outlined'}
            onPress={() => setActiveTab('Buscar')}
            style={styles.tabButton}
          >
            Buscar
          </Button>
        </View>

        {/* Barra de búsqueda */}
        <RNTextInput
          style={styles.searchInput}
          placeholder="Buscar..."
          value={textoBuscar}
          onChangeText={setTextoBuscar}
        />

        {/* Lista */}
        <FlatList
          data={elementos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: item.urlImagen }}
                style={styles.cardImage}
                resizeMode="cover"
              />
              <Text style={styles.cardTitle}>{item.titulo}</Text>
              <Text style={styles.cardText}>
                {item.mostrarTodo
                  ? item.descripcion
                  : item.descripcion.substring(0, 30) + '...'}
              </Text>
              <TouchableOpacity onPress={() => toggleMostrar(item.id)}>
                <Text style={styles.link}>
                  {item.mostrarTodo ? 'Ver menos' : 'Ver más'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />

        {/* Barra de navegación */}
        <View style={styles.navBar}>
          <MaterialCommunityIcons name="home" size={28} color="#3f51b5" />
          <MaterialCommunityIcons name="magnify" size={28} color="#999" />
          <MaterialCommunityIcons name="bell-outline" size={28} color="#999" />
          <MaterialCommunityIcons name="account-outline" size={28} color="#999" />
        </View>
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 20, paddingTop: 40 },
    title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
    tabs: { flexDirection: 'row', marginBottom: 20 },
    tabButton: { marginRight: 10 },
    searchInput: {
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 8,
      padding: 10,
      marginBottom: 20,
    },
    card: { backgroundColor: '#f8f8f8', borderRadius: 10, padding: 16, marginBottom: 16 },
    cardImage: { width: '100%', height: 150, borderRadius: 10, marginBottom: 10 },
    cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
    cardText: { fontSize: 14, color: '#555' },
    link: { marginTop: 8, color: '#3f51b5', fontWeight: 'bold' },
    navBar: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingVertical: 12,
      borderTopWidth: 1,
      borderColor: '#e0e0e0',
    },
  });
