import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { initializeDatabase, getPlayers, addPlayer } from '../services/storage';
import { Player } from '../models/types';

function makePlayer(): Player {
  const now = new Date().toISOString();
  return {
    id: `player-${Date.now()}`,
    firstName: 'Jordan',
    lastName: 'Baker',
    uniformNumber: '12',
    primaryPosition: 'Shortstop',
    sport: 'Baseball',
    createdAt: now,
  };
}

export default function RosterScreen() {
  const navigation = useNavigation();
  const [players, setPlayers] = useState<Player[]>([]);

  useEffect(() => {
    async function loadPlayers() {
      await initializeDatabase();
      setPlayers(await getPlayers());
    }

    loadPlayers();
  }, []);

  async function handleAddSamplePlayer() {
    const player = makePlayer();
    await addPlayer(player);
    setPlayers(await getPlayers());
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Roster</Text>
        <Button title="Add Player" onPress={handleAddSamplePlayer} />
      </View>
      <FlatList
        data={players}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('PlayerDetail' as never, { playerId: item.id } as never)}
          >
            <Text style={styles.playerName}>{item.firstName} {item.lastName}</Text>
            <Text style={styles.playerMeta}>{item.sport} • #{item.uniformNumber} • {item.primaryPosition}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No players yet. Tap Add Player to begin.</Text>}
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
  playerName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  playerMeta: {
    color: '#5e6d7a',
  },
  empty: {
    fontSize: 16,
    color: '#718096',
    marginTop: 40,
    textAlign: 'center',
  },
});
