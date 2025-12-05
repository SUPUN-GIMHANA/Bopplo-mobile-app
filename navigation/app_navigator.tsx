import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoadingPage from '../app/welcome/LoadingPage';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="LoadingPage" component={LoadingPage} />
    </Stack.Navigator>
  );
}