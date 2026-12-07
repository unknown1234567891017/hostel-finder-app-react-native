import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HostlyProvider } from '../context/HostlyContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <HostlyProvider>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(student)" />
          <Stack.Screen name="(owner)" />
          <Stack.Screen
            name="filters"
            options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
          />
          <Stack.Screen name="hostel/[id]" />
          <Stack.Screen name="contact/[id]" />
          <Stack.Screen name="reviews/[id]" />
        </Stack>
      </HostlyProvider>
    </SafeAreaProvider>
  );
}
