import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './screens/LoginScreen';
import LoginQRScreen from './screens/LoginQRScreen';
import QueryProductScreen from './screens/QueryProductScreen';
import ProductInfoScreen from './screens/ProductInfoScreen';
import MainMenuScreen from './screens/MainMenuScreen';
import TakeOutProductMenuScreen from './screens/TakeOutProductMenuScreen';
import '../global.css'; // Assuming this sets up Tailwind or global styles

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer independent={true}>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false, // Hiding header for all screens as Layout handles logo
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="LoginQR" component={LoginQRScreen} />
        <Stack.Screen name="QueryProduct" component={QueryProductScreen} />
        <Stack.Screen name="ProductInfo" component={ProductInfoScreen} />
        <Stack.Screen name="MainMenu" component={MainMenuScreen} />
        <Stack.Screen name="TakeOutProductMenu" component={TakeOutProductMenuScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;