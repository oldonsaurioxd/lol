import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { Monitor, Power, Search, LogOut, Package, RotateCcw, ArrowLeftRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function MainMenu() {
  const router = useRouter();

  const handleSync = () => {
    console.log('Sync button pressed');
  };

  const handleCloseApp = () => {
    console.log('Close app button pressed');
  };

  const handleConsultProduct = () => {
    router.push('/consultar/consultar-producto'); // Navigate to consult product screen
  };

  const handleSignOut = () => {
    router.push('/'); // Navigate to login screen
  };

  const handleSacarProducto = () => {
    router.push('/sacar-producto/sacar-producto');
  };

  const handleDevolverProducto = () => {
    router.push('/devolver-producto');
  };

  const handleTraspaso = () => {
    router.push('/traspaso');
  };

  return (
    <SafeAreaView className="flex-1 bg-green-500 flex-col w-full justify-between">
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />
      
      {/* Header */}
      <View className="flex-row items-center justify-between p-4 pb-0">
        <TouchableOpacity 
          onPress={handleSignOut}
          className="items-center"
        >
          <LogOut size={18} color="white" />
          <Text className="text-white font-bold text-sm mt-2">CERRAR SESIÓN</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={handleSync}
          className="items-center"
        >
          <Monitor size={18} color="white" />
          <Text className="text-white font-bold text-sm mt-2">SINCRONIZAR</Text>
        </TouchableOpacity>

        
      </View>

      {/* Main Content */}
      <View className="justify-around px-6 py-4 h-[80%]">
        <View className="bg-white rounded-3xl p-6 shadow-lg flex-1 justify-center">
          {/* Logo Image */}
          <View className="items-center mb-8">
            <Image 
              source={require('../assets/ailow.png')}
              className="max-w-[260px]"
              resizeMode="contain"
            />
          </View>

          {/* Menu Options - Horizontal Layout */}
          <View className="flex-row justify-between space-x-4 flex-1 items-center py-8">
            {/* Sacar Producto De Bodega */}
            <TouchableOpacity
              onPress={handleSacarProducto}
              className="flex-1 bg-blue-50 border border-blue-200 p-8 rounded-3xl shadow-md active:bg-blue-100 mx-1 h-full "
            >
              <View className="items-center h-full justify-center">
                <View className="w-16 h-16 bg-blue-100 rounded-2xl items-center justify-center mb-4">
                  <Package size={32} color="#3b82f6" />
                </View>
                <Text className="text-blue-700 font-bold text-lg text-center leading-tight">
                  SACAR PRODUCTO
                </Text>
                <Text className="text-blue-700 font-bold text-lg text-center leading-tight">
                  DE BODEGA
                </Text>
              </View>
            </TouchableOpacity>

            {/* Devolver Producto A Bodega */}
            <TouchableOpacity
              onPress={handleDevolverProducto}
              className="flex-1 bg-orange-50 border border-orange-200 p-8 rounded-3xl shadow-md active:bg-orange-100 mx-1 h-full"
            >
              <View className="items-center h-full justify-center">
                <View className="w-16 h-16 bg-orange-100 rounded-2xl items-center justify-center mb-4">
                  <RotateCcw size={32} color="#f97316" />
                </View>
                <Text className="text-orange-700 font-bold text-lg text-center leading-tight">
                  DEVOLVER PRODUCTO
                </Text>
                <Text className="text-orange-700 font-bold text-lg text-center leading-tight">
                  A BODEGA
                </Text>
              </View>
            </TouchableOpacity>

            {/* Traspaso */}
            <TouchableOpacity
              onPress={handleTraspaso}
              className="flex-1 bg-purple-50 border border-purple-200 p-8 rounded-3xl shadow-md active:bg-purple-100 mx-1 h-full"
            >
              <View className="items-center h-full justify-center">
                <View className="w-16 h-16 bg-purple-100 rounded-2xl items-center justify-center mb-4">
                  <ArrowLeftRight size={32} color="#a855f7" />
                </View>
                <Text className="text-purple-700 font-bold text-lg text-center leading-tight">
                  TRASPASO
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Bottom Navigation */}
      <View className="flex-row justify-between pb-4 pl-4 w-full px-2 pt-2">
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
    </SafeAreaView>
  );
}