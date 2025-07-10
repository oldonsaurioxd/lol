import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  ActivityIndicator,
} from 'react-native';
import { User, Lock, QrCode, Monitor, Power, Search, ChevronDown } from 'lucide-react-native';
import { useRouter } from 'expo-router'; // Import useRouter for navigation
import NumericPad from './components/NumericPad';
import UserSelect from './components/UserSelect';
import { loginUser, syncData } from './services/api';


export default function Login() {
  const router = useRouter(); // Initialize the router for navigation
  const [selectedUser, setSelectedUser] = useState(null);
  const [password, setPassword] = useState('');
  const [showUserModal, setShowUserModal] = useState(false);
  const [showKeypad, setShowKeypad] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUserSelect = (user) => {
    setSelectedUser(user);
    setShowUserModal(false);
  };

  const handleNumberPress = (number) => {
    if (password.length < 6) {
      setPassword(prev => prev + number);
    }
  };

  const handleDelete = () => {
    setPassword(prev => prev.slice(0, -1));
  };

  const handleConfirm = () => {
    setShowKeypad(false);
  };

  const handleLogin = async () => {
    if (selectedUser && password) {
      // Handle login logic here
      console.log('Login attempt:', { user: selectedUser, password });
      router.push('/mainMenu'); // Navigate to main menu on successful login

    }
  };

  const handleQRLogin = () => {
    router.push('/loginQR'); // Navigate to QR login screen
  };

  const handleSync = () => {
    console.log('Sync button pressed');
  };

  const handleCloseApp = () => {
    console.log('Close app button pressed');
  };

  const handleConsultProduct = () => {
    router.push('/consultar-producto'); // Navigate to consult product screen
  };

  return (
    <SafeAreaView className="flex-1 bg-green-500 flex-col w-full  justify-between"> 
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />
      
      {/* Header */}
      <View className="flex-row items-center justify-end p-4 pb-0">
        <TouchableOpacity 
          onPress={handleSync}
          className="items-center"
        >
          <Monitor size={18} color="white" />
          <Text className="text-white font-bold text-sm mt-2">SINCRONIZAR</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content - Expanded */}
      <View className="justify-around px-6 py-4 h-[80%]">
        <View className="bg-white rounded-3xl p-4 boxShadow-lg flex-1  justify-between">
          {/* Logo Image */}
          <View className=" items-center ">
            <Image 
              source={require('../assets/ailow.png')}
              className="max-w-[260px]"
              resizeMode="contain"

            />
          </View>

          {/* User Selection */}
          <View className="flex-col items-start w-full max-h-[80%]">
            <TouchableOpacity
              onPress={() => setShowUserModal(true)}
              className="flex-row items-center p-5 bg-gray-200 rounded-xl mb-6 w-full "
            >
              <User size={22} color="#6b7280" />
              <Text className={`flex-1 ml-4 text-md font-bold ${selectedUser ? 'text-gray-800 font-medium' : 'text-gray-400'}`}>
                {selectedUser ? selectedUser.name : 'SELECCIONAR USUARIO'}
              </Text>
              <ChevronDown size={22} color="#6b7280" />
            </TouchableOpacity>

            {/* Password Input */}
            <TouchableOpacity
              onPress={() => setShowKeypad(true)}
              className="flex-row items-center p-5 bg-gray-200 rounded-xl mb-8 w-full"
            >
              <Lock size={22} color="#6b7280" />
              <View className="flex-1 ml-4">
                {password ? (
                  <View className="flex-row">
                    {[...Array(password.length)].map((_, index) => (
                      <Text key={index} className="text-gray-800 text-xl mr-2">•</Text>
                    ))}
                  </View>
                ) : (
                  <Text className="text-gray-400 text-md font-bold">CONTRASEÑA</Text>
                )}
              </View>
            </TouchableOpacity>
          </View>

          {/* Login Button */}
          <View className="flex-col items-start w-full p-4 rounded-xl">
            <TouchableOpacity
              onPress={handleLogin}
              className={`p-5 w-full rounded-xl flex-row items-center justify-center mb-4 max-h-12 ${
                selectedUser && password.length == 6 ? 'bg-green-500' : 'bg-gray-300'
              }`}
              disabled={!selectedUser || !password}
            >
              <Text className="text-white font-bold text-lg">INGRESAR</Text>
            </TouchableOpacity>

            {/* QR Login Button */}
            <TouchableOpacity
              onPress={handleQRLogin}
              className="p-5 w-full rounded-xl flex-row items-center justify-center max-h-12 mb-4 bg-gray-100 border-2 border-green-500"
            >
              <QrCode size={26} color="#22c55e" />
              <Text className="text-green-500 font-bold text-lg ml-3">INGRESAR CON QR</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Bottom Navigation */}
      <View className="flex-row justify-between pb-4 pl-4 w-full px-2 pt-2 ">
        <TouchableOpacity 
          onPress={handleCloseApp}
          className="items-center"
        >
          <Power size={20} color="white" />
          <Text className="text-white text-xs mt-1 font-bold">CERRAR</Text>
          <Text className="text-white text-xs font-bold">APLICACIÓN</Text>
        </TouchableOpacity>
        
        <Text className="text-white text-xs self-end">Versión ST1.4.0</Text>
        
        <TouchableOpacity 
          onPress={handleConsultProduct}
          className="items-center"
        >
          <Search size={20} color="white" />
          <Text className="text-white text-xs mt-1 font-bold">CONSULTAR</Text>
          <Text className="text-white text-xs font-bold">PRODUCTO</Text>
        </TouchableOpacity>
      </View>

      {/* Modals */}
      <UserSelect
        visible={showUserModal}
        onClose={() => setShowUserModal(false)}
        onSelectUser={handleUserSelect}
        selectedUser={selectedUser}
      />

      <NumericPad
        visible={showKeypad}
        onClose={() => setShowKeypad(false)}
        onNumberPress={handleNumberPress}
        onDelete={handleDelete}
        onConfirm={handleConfirm}
        password={password}
      />
    </SafeAreaView>
  );
}