import { useRouter } from "expo-router";
import { useEffect } from "react";
import { routes } from "../constants/routes.jsx";
import { View, Text } from 'react-native';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    // redirect to login when the app starts
    const timer = setTimeout(() => {
      router.replace(routes.LOGIN);
    }, 1000); // Redirect after 1 second

  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Loading...</Text>
    </View>
  );
}
