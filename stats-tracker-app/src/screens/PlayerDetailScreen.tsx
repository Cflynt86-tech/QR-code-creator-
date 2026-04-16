import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { getPlayerById } from '../services/storage';
import { Player } from '../models/types';
import { RootStackParamList } from '../navigation/AppNavigator';

type PlayerDetailRouteProp = RouteProp<RootStackParamList, 'PlayerDetail'>;

export default function PlayerDetailScreen() {
  const route = useRoute<PlayerDetailRouteProp>();
  const [player, setPlayer] = useState<Player | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPlayer() {
      if (!route.params?.playerId) {
        setLoading(false);
        return;
      }
      const data = await getPlayerById(route.params.playerId);
      setPlayer(data);
      setLoading(false);
    }

    loadPlayer();
  }, [route.params]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#1f3d8a" />
      </View>
    );
  }

  if (!player) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Player not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{player.firstName} {player.lastName}</Text>
      <Text style={styles.subtitle}>{player.sport} • #{player.uniformNumber}</Text>
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Primary Position</Text>
        <Text style={styles.sectionValue}>{player.primaryPosition}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Created</Text>
        <Text style={styles.sectionValue}>{new Date(player.createdAt).toLocaleDateString()}</Text>
      </View>
      <Text style={styles.note}>
        This screen will expand to show position-specific stats, logs, and season performance for the selected player.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f4f6fb',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7a8c',
    marginBottom: 24,
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 15,
    color: '#667085',
    marginBottom: 6,
  },
  sectionValue: {
    fontSize: 18,
    fontWeight: '600',
  },
  note: {
    marginTop: 20,
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
  },
});
