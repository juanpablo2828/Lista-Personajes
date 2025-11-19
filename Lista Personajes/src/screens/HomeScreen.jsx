import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text, View, FlatList, Image, ActivityIndicator } from 'react-native';
import { fetchCharacters } from '../api/theSimpsons';
import Character from '../components/CharacterCard';
import styles from '../styles/CharacterStyles';

export default function HomeScreen() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function getCharacters() {
    try {
      setLoading(true);
      const res = await fetchCharacters();
      setCharacters(res);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getCharacters();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Cargando personajes...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>Error: {error}</Text>
      </View>
    );
  }

  const imprimirItem = ({item}) => (
    <Character item={item} />
  )

  return (
    <View style={styles.container}>
      <Text style={styles.title}>los simpsons</Text>
      <FlatList
        data={characters}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <Character item={item} />}
        contentContainerStyle={styles.list}
      />
      <StatusBar style="auto" />
    </View>
  );
}
