import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StatusBar, StyleSheet } from 'react-native';
import '../global.css'; // Import global CSS for NativeWind

const LoginScreen = () => {
  return (
    <View className="flex-1 items-center justify-center bg-green-50 p-6">
      <StatusBar barStyle="dark-content" backgroundColor="#f0fdf4" /> {/* green-50 */}

      <View className="absolute top-16 left-6 flex-row items-center md:top-20 md:left-10">
        <Image
          source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0w6qiEjDWopTV3tllAh_sKaQbe3dI588aJA&s' }} // Slightly larger logo
          className="h-12 w-12 mr-3 rounded-full md:h-14 md:w-14"
        />
        <Text className="text-2xl font-bold text-green-700 md:text-3xl">Company Name</Text>
      </View>

      <View className="w-full max-w-sm bg-white p-8 rounded-xl shadow-2xl">
        <Text className="text-3xl font-bold text-center text-green-600 mb-8 md:text-4xl">
          Login
        </Text>

        <View className="mb-5">
          <Text className="text-base font-semibold text-gray-700 mb-1 ml-1">Username</Text>
          <TextInput
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg text-base
                       focus:border-green-500 focus:ring-2 focus:ring-green-500 bg-white text-gray-900"
            placeholder="Enter your username"
            placeholderTextColor="#9ca3af" // gray-400
            // value={username}
            // onChangeText={setUsername}
          />
        </View>

        <View className="mb-6">
          <Text className="text-base font-semibold text-gray-700 mb-1 ml-1">Password</Text>
          <TextInput
            className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg text-base
                       focus:border-green-500 focus:ring-2 focus:ring-green-500 bg-white text-gray-900"
            placeholder="Enter your password"
            placeholderTextColor="#9ca3af" // gray-400
            secureTextEntry
            // value={password}
            // onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity
          className="w-full bg-green-600 py-3.5 rounded-lg shadow-md active:bg-green-700"
          // onPress={handleSignIn}
        >
          <Text className="text-white text-center font-semibold text-lg">
            Sign In
          </Text>
        </TouchableOpacity>

        <View className="mt-6 items-center">
          <Text className="text-sm text-gray-600 mb-3">Or</Text>
          <TouchableOpacity
            className="w-full flex-row items-center justify-center py-3 px-4 border border-green-300 rounded-lg bg-white active:bg-green-100"
            // onPress={handleQrSignIn}
          >
            {/* Simple Unicode QR Code-like symbol. Replace with an <Image> or SVG icon if available */}
            <Text className="text-green-600 text-2xl mr-2.5">▣</Text>
            <Text className="text-green-700 font-medium text-base">
              Sign in with QR code
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View className="absolute bottom-6">
        <Text className="text-sm text-green-700/80">
          © {new Date().getFullYear()} Company Name. All rights reserved.
        </Text>
      </View>
    </View>
  );
};

export default LoginScreen;

// You can add StyleSheet entries here if needed for styles not achievable with Tailwind
// const styles = StyleSheet.create({});