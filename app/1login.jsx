import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter
import '../global.css'; // Import global styles for Tailwind CSS
import { UserPicker } from './components/UserPicker'; // Import custom picker component
import { PasswordInput } from './components/PasswordInput';

// Mock data for usernames
const mockUsers = [
  { id: '1', name: 'User Alpha' },
  { id: '2', name: 'User Beta' },
  { id: '3', name: 'User Gamma' },
  { id: '4', name: 'User Delta' },
  { id: '5', name: 'User Epsilon' },
  { id: '6', name: 'User Zeta' },
  { id: '7', name: 'User Eta' },
  { id: '8', name: 'User Theta' },
  { id: '9', name: 'User Iota' },
  { id: '10', name: 'User Kappa' },
];

const LoginScreen = () => { 
  const [selectedUser, setSelectedUser] = useState(null); // Default to the first user
  const [password, setPassword] = useState(''); // State for password input
  const router = useRouter(); // Initialize the router

  const handlePickerChange = (itemValue) => {
    setSelectedUser(itemValue);
  };

  return (
    <View className="bg-background flex-1 items-center justify-center">
      <View className="w-[80%] h-[80%] bg-white rounded-xl shadow-xl p-6 flex items-center justify-center">
        <View className="flex-2 flex-col items-center justify-around w-full h-full bg-blue-200">
          <Image
            source={require('../assets/ailow.png')} // Adjust the path to your logo image
            //style to fit the image within the container
            style={{ width: 350, height: 150, resizeMode: 'contain' }}
          />
        </View>
        <View className="flex-1 flex-col items-center justify-around w-full h-full bg-red-200">
          <UserPicker
            users={mockUsers}
            selectedUser={selectedUser}
            onChange={handlePickerChange}
            style={{ width: '100%' }} // Full width for the picker
          />

          <PasswordInput
            password={password}
            onPasswordChange={setPassword}
            passwordLength={4} // Set the desired password length
            style={{ width: '100%' }} // Full width for the password input
          />


        </View>
        <View className="flex-1 flex-col items-center justify-around w-full h-full bg-red-200">
          <Text className="text-2xl font-bold text-gray-800 mb-4">Sign In</Text>
        </View>

      </View>
    </View>
      
  );
};



export default LoginScreen;
