import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import { Monitor, Power, Search, ArrowLeft, ClipboardList, Package } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { fetchActiveOrders, syncData } from '../services/api';

export default function SacarProducto() {
  const router = useRouter();
  const [activeOrders, setActiveOrders] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => { // Renamed fetchActiveOrders to loadOrders for clarity
      setLoading(true);
      try {
        const response = await fetchActiveOrders(); // Call your API function
        if (response.status === 200) {
          setActiveOrders(response.data.activeOrders);
        } else {
          console.error('Error fetching active orders from API:', response.message);
          setActiveOrders(0); // Set to 0 or handle error display
        }
      } catch (error) {
        console.error('Network error fetching active orders:', error);
        setActiveOrders(0); // Set to 0 on network error
      } finally {
        setLoading(false);
      }
    };
  
    loadOrders(); // Call the async function
  }, []);

  const handleGoBack = () => {
    router.back();
  };

  const handleSync = () => {
    console.log('Sync button pressed');
  };

  const handleCloseApp = () => {
    console.log('Close app button pressed');
  };

  const handleConsultProduct = () => {
    router.push('/consultar/consultar-producto'); // Navigate to consult product screen
  };

  const handleTrabajarOrden = () => {
    router.push('/sacar-producto/trabajar-orden');
  };

  const handleSacarProductoDirecto = () => {
    router.push('/sacar-producto-directo');
  };

  return (
    <SafeAreaView className="flex-1 bg-green-500 flex-col w-full justify-between">
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />
      
      {/* Header */}
      <View className="flex-row items-center justify-between p-4 pb-0">
        <TouchableOpacity 
          onPress={handleGoBack}
          className="items-center"
        >
          <ArrowLeft size={20} color="white" />
          <Text className="text-white font-bold text-sm mt-2">VOLVER</Text>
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
          <View className="items-center mb-6">
            <Image 
              source={require('../../assets/ailow.png')}
              className="max-w-[260px]"
              resizeMode="contain"
            />
          </View>

          {/* Page Title 
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-blue-100 rounded-3xl items-center justify-center mb-4">
              <Package size={40} color="#3b82f6" />
            </View>
            <Text className="text-2xl font-bold text-gray-800 text-center">
              SACAR PRODUCTO DE BODEGA
            </Text>
          </View>*/}

          {/* Menu Options - Horizontal Layout */}
          <View className="flex-row justify-center space-x-8 flex-1 items-center py-8">
            {/* Trabajar Orden De Aplicacion */}
            <TouchableOpacity
              onPress={handleTrabajarOrden}
              className="bg-green-50 border border-green-200 p-8 rounded-3xl shadow-lg active:bg-green-100 flex-1 max-w-[45%] h-full"
            >
              <View className="items-center relative h-full justify-center">
                {/* Active Orders Badge */}
                {!loading && activeOrders > 0 && (
                  <View className="absolute -top-2 -right-2 bg-red-500 rounded-full min-w-8 h-8 items-center justify-center px-2">
                    <Text className="text-white font-bold text-sm">
                      {activeOrders}
                    </Text>
                  </View>
                )}
                
                <View className="w-16 h-16 bg-green-100 rounded-2xl items-center justify-center mb-4">
                  <ClipboardList size={32} color="#22c55e" />
                </View>
                
                <Text className="text-green-700 font-bold text-lg text-center leading-tight">
                  TRABAJAR ORDEN
                </Text>
                <Text className="text-green-700 font-bold text-lg text-center leading-tight">
                  DE APLICACIÓN
                </Text>
                
                {loading ? (
                  <Text className="text-green-600 text-sm mt-2">Cargando...</Text>
                ) : (
                  <Text className="text-green-600 text-sm mt-2 text-center">
                    {activeOrders} {activeOrders === 1 ? 'orden activa' : 'órdenes activas'}
                  </Text>
                )}
              </View>
            </TouchableOpacity>

            {/* Sacar Producto De Bodega Directo */}
            <TouchableOpacity
              onPress={handleSacarProductoDirecto}
              className="bg-blue-50 border border-blue-200 p-8 rounded-3xl shadow-lg active:bg-blue-100 flex-1 max-w-[45%] h-full"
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
                <Text className="text-blue-600 text-sm mt-2">
                  Salida directa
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