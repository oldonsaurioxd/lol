import React from 'react';
import { Stack } from 'expo-router';
import '../global.css'; // Ensure global styles are loaded

const RootLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Define screens that are part of the root stack navigator here if needed,
          or rely on file-based routing for all screens.
          For example, a modal screen could be defined here.
          <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      */}
    </Stack>
  );
};

export default RootLayout;
