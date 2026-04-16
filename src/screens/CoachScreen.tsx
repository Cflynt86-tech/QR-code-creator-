import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import { initializeDatabase, getCoaches, addCoach } from '../services/storage';
import { Coach } from '../models/types';

function makeCoach(): Coach {
  const now = new Date().toISOString();
  return {
    id: `coach-${Date.now()}`,
    name: 'Casey Coleman',
    role: 'Head Coach',
    notes: 'Tracks training sessions, lineups, and player development.',
    createdAt: now,
  };
}

export default function CoachScreen() {
  const [coaches, setCoaches] = useState<Coach[]>([]);

  useEffect(() => {
    async function loadCoaches() {
      await initializeDatabase();
      setCoaches(await getCoaches());
    }

    loadCoaches();
  }, []);

  async function handleAddCoach() {
    const coach = makeCoach();
    await addCoach(coach);
    setCoaches(await getCoaches());
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Coaches</Text>
        <Button title="Add Coach" onPress={handleAddCoach} />
      </View>
      <FlatList
        data={coaches}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.role}>{item.role}</Text>
            <Text style={styles.notes}>{item.notes}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No coaches added yet. Tap Add Coach to begin.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f4f6fb',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
  },
  role: {
    marginTop: 6,
    color: '#4f5f7f',
    fontSize: 15,
  },
  notes: {
    marginTop: 10,
    color: '#6b7a8c',
    lineHeight: 20,
  },
  empty: {
    fontSize: 16,
    color: '#718096',
    marginTop: 40,
    textAlign: 'center',
  },
});
