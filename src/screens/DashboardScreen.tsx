import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { initializeDatabase, getPlayers, getSeasons, getCoaches } from '../services/storage';

export default function DashboardScreen() {
  const [playerCount, setPlayerCount] = useState(0);
  const [seasonCount, setSeasonCount] = useState(0);
  const [coachCount, setCoachCount] = useState(0);

  useEffect(() => {
    async function loadData() {
      await initializeDatabase();
      const players = await getPlayers();
      const seasons = await getSeasons();
      const coaches = await getCoaches();

      setPlayerCount(players.length);
      setSeasonCount(seasons.length);
      setCoachCount(coaches.length);
    }

    loadData();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Team Stats Dashboard</Text>
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Players tracked</Text>
        <Text style={styles.cardValue}>{playerCount}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Seasons logged</Text>
        <Text style={styles.cardValue}>{seasonCount}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Coaches recorded</Text>
        <Text style={styles.cardValue}>{coachCount}</Text>
      </View>
      <Text style={styles.note}>
        Use the roster and season tabs to add players, coaches, and performance records. All data stays local on your device.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f4f6fb',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  cardLabel: {
    fontSize: 16,
    color: '#55617e',
    marginBottom: 10,
  },
  cardValue: {
    fontSize: 36,
    fontWeight: '700',
    color: '#1f3d8a',
  },
  note: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    color: '#667085',
  },
});
