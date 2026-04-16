import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import { initializeDatabase, getSeasons, addSeason } from '../services/storage';
import { Season } from '../models/types';

function makeSeason(): Season {
  const now = new Date().toISOString();
  return {
    id: `season-${Date.now()}`,
    year: new Date().getFullYear(),
    sport: 'Softball',
    wins: 8,
    losses: 4,
    ties: 1,
    notes: 'Early season record with strong defense and improving offense.',
    createdAt: now,
  };
}

export default function SeasonScreen() {
  const [seasons, setSeasons] = useState<Season[]>([]);

  useEffect(() => {
    async function loadSeasons() {
      await initializeDatabase();
      setSeasons(await getSeasons());
    }

    loadSeasons();
  }, []);

  async function handleAddSeason() {
    const season = makeSeason();
    await addSeason(season);
    setSeasons(await getSeasons());
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Season Records</Text>
        <Button title="Add Season" onPress={handleAddSeason} />
      </View>
      <FlatList
        data={seasons}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.year}>{item.year} • {item.sport}</Text>
            <Text style={styles.record}>{item.wins}-{item.losses}-{item.ties}</Text>
            <Text style={styles.notes}>{item.notes}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No season records yet. Tap Add Season to begin.</Text>}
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
  year: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  record: {
    fontSize: 16,
    color: '#1f3d8a',
    marginBottom: 8,
  },
  notes: {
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
