import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../screens/DashboardScreen';
import RosterScreen from '../screens/RosterScreen';
import CoachScreen from '../screens/CoachScreen';
import SeasonScreen from '../screens/SeasonScreen';
import PlayerDetailScreen from '../screens/PlayerDetailScreen';

export type RootStackParamList = {
  MainTabs: undefined;
  PlayerDetail: { playerId: string };
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Roster" component={RosterScreen} />
      <Tab.Screen name="Coaches" component={CoachScreen} />
      <Tab.Screen name="Seasons" component={SeasonScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="PlayerDetail" component={PlayerDetailScreen} options={{ title: 'Player Detail' }} />
    </Stack.Navigator>
  );
}
