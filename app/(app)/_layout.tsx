import React from 'react';
import { Stack } from 'expo-router';

export default function AppLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="results" />
      <Stack.Screen name="property/[id]" />
      <Stack.Screen name="checkout" />
      <Stack.Screen name="confirmation" options={{ animation: 'fade' }} />
      <Stack.Screen name="bookings" />
    </Stack>
  );
}
