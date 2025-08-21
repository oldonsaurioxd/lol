import { useRouter } from "expo-router";
import { useEffect } from "react";
import { routes } from "../constants/routes.jsx";
import { View, Text } from 'react-native';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace(routes.SIMPLE_LOGIN);
    }, 1000);

  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Loading...</Text>
    </View>
  );
}
