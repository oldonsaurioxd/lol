import { Slot } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import '../global.css'; // Import global styles
import * as ScreenOrientation from 'expo-screen-orientation';


export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());

  // Lock the screen orientation to portrait
  useEffect(() => {
    async function lockOrientation() {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_RIGHT);
    }
    lockOrientation();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Slot />
    </QueryClientProvider>
  );
}
