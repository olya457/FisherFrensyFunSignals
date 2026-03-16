import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

import LoadingScreen from '../screens/LoadingScreen';
import OnboardingScreen from '../screens/OnboardingerfScreen';
import MoodScreen from '../screens/MooderfevScreen';
import MenuScreen from '../screens/MenuScreen';

import AskRiverScreen from '../screens/AskrScreen';
import NicknameScreen from '../screens/NicknamesfScreen';
import StoriesScreen from '../screens/StoriesesScreen';
import DailyQuizScreen from '../screens/QuizhvjhgScreen';
import WormJarScreen from '../screens/WormJarhgghScreen';
import SettingsScreen from '../screens/SettingsmScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Loading" component={LoadingScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Mood" component={MoodScreen} />
      <Stack.Screen name="Menu" component={MenuScreen} />
      <Stack.Screen name="AskRiver" component={AskRiverScreen} />
      <Stack.Screen name="Nickname" component={NicknameScreen} />
      <Stack.Screen name="Stories" component={StoriesScreen} />
      <Stack.Screen name="DailyQuiz" component={DailyQuizScreen} />
      <Stack.Screen name="WormJar" component={WormJarScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}