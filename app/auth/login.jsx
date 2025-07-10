import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  ActivityIndicator, // Import ActivityIndicator for loading feedback
} from 'react-native';
import { User, Lock, QrCode, Monitor, Power, Search, ChevronDown } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import NumericPad from '../components/NumericPad';
import UserSelect from '../components/UserSelect';

// Import your centralized API functions
import { loginUser, syncData } from '../services/api';

export default function App() {
  const router = useRouter();
  const [selectedUser, setSelectedUser] = useState(null);
  const [password, setPassword] = useState('');
  const [showUserModal, setShowUserModal] = useState(false);
  const [showKeypad, setShowKeypad] = useState(false);
  const [loading, setLoading] = useState(false); // State for loading indicator
  const [loginMessage, setLoginMessage] = useState(''); // New state for login feedback messages
  const [syncMessage, setSyncMessage] = useState(''); // New state for sync feedback messages


  const handleUserSelect = (user) => {
    setSelectedUser(user);
    setShowUserModal(false);
    setLoginMessage(''); // Clear any previous login messages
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
    setLoginMessage(''); // Clear previous messages
    if (!selectedUser) {
      setLoginMessage('Por favor, seleccione un usuario.'); // Please select a user
      return;
    }
    if (password.length !== 6) {
      setLoginMessage('La contraseña debe tener 6 dígitos.'); // Password must be 6 digits
      return;
    }

    setLoading(true); // Start loading
    try {
      const response = await loginUser(selectedUser.id, password);

      if (response.status === 200 && response.data.success) {
        setLoginMessage(`¡Bienvenido, ${response.data.user.name}!`); // Welcome
        router.push('/mainMenu');
      } else {
        setLoginMessage(response.data.message || 'Ocurrió un error desconocido.'); // Unknown error occurred
      }
    } catch (error) {
      console.error('Login screen API error:', error);
      setLoginMessage('No se pudo conectar con el servidor. Inténtelo de nuevo.'); // Could not connect to server
    } finally {
      setLoading(false); // Stop loading
    }
  };

  const handleQRLogin = () => {
    router.push('/loginQR');
  };

  const handleSync = async () => {
    setSyncMessage(''); // Clear previous messages
    setLoading(true); // Start loading for sync
    try {
      const response = await syncData();
      if (response.status === 200 && response.data.success) {
        setSyncMessage(response.data.message); // Sync successful
      } else {
        setSyncMessage(response.data.message || 'Ocurrió un error al sincronizar.'); // Sync error
      }
    } catch (error) {
      console.error('Sync error:', error);
      setSyncMessage('No se pudo sincronizar. Inténtelo de nuevo.'); // Could not sync
    } finally {
      setLoading(false);
    }
  };

  const handleCloseApp = () => {
    // Removed Alert.alert as per instruction.
    // For a production app, you would implement a custom confirmation modal here.
    console.log('Cerrando aplicación...'); // Closing application
    // Add platform-specific code for closing the app if needed
  };

  const handleConsultProduct = () => {
    router.push('/consultar/consultar-producto');
  };

  return (
    <SafeAreaView className="flex-1 bg-green-500 flex-col w-full justify-between">
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />

      {/* Header */}
      <View className="flex-row items-center justify-end p-4 pb-0">
        <TouchableOpacity
          onPress={handleSync}
          className="items-center"
          disabled={loading}
        >
          <Monitor size={18} color="white" />
          <Text className="text-white font-bold text-sm mt-2">SINCRONIZAR</Text>
        </TouchableOpacity>
      </View>
      {syncMessage ? (
        <Text className={`text-center text-sm font-semibold ${syncMessage.includes('Error') ? 'text-red-300' : 'text-white'}`}>
          {syncMessage}
        </Text>
      ) : null}

      {/* Main Content - Expanded */}
      <View className="justify-around px-6 py-4 h-[80%]">
        <View className="bg-white rounded-3xl p-4 shadow-lg flex-1 justify-between">
          {/* Logo Image */}
          <View className=" items-center ">
            <Image
              source={require('../../assets/ailow.png')}
              className="max-w-[260px]"
              resizeMode="contain"
            />
          </View>

          {/* User Selection */}
          <View className="flex-col items-start w-full max-h-[80%]">
            <TouchableOpacity
              onPress={() => setShowUserModal(true)}
              className="flex-row items-center p-5 bg-gray-200 rounded-xl mb-6 w-full"
              disabled={loading}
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
              disabled={loading}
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
            {loginMessage ? (
              <Text className={`text-center text-sm font-semibold mb-2 w-full text-red-500`}>
                {loginMessage}
              </Text>
            ) : null}
            <TouchableOpacity
              onPress={handleLogin}
              className={`p-5 w-full rounded-xl flex-row items-center justify-center mb-4 max-h-12 ${
                selectedUser && password.length === 6 && !loading ? 'bg-green-500' : 'bg-gray-300'
              }`}
              disabled={!selectedUser || password.length !== 6 || loading}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text className="text-white font-bold text-lg">INGRESAR</Text>
              )}
            </TouchableOpacity>

            {/* QR Login Button */}
            <TouchableOpacity
              onPress={handleQRLogin}
              className="p-5 w-full rounded-xl flex-row items-center justify-center max-h-12 mb-4 bg-gray-100 border-2 border-green-500"
              disabled={loading}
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
          disabled={loading}
        >
          <Power size={20} color="white" />
          <Text className="text-white text-xs mt-1 font-bold">CERRAR</Text>
          <Text className="text-white text-xs font-bold">APLICACIÓN</Text>
        </TouchableOpacity>

        <Text className="text-white text-xs self-end">Versión ST1.4.0</Text>

        <TouchableOpacity
          onPress={handleConsultProduct}
          className="items-center"
          disabled={loading}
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
