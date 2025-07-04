import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  ScrollView,
} from 'react-native';
import { ArrowLeft, Package, Warehouse } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function ProductInfo() {
  const router = useRouter();
  const { productCode, scannedContainer, containerAmount } = useLocalSearchParams();

  // Mock product data - in real app this would come from API
  const productData = {
    name: 'Fertilizante NPK 20-20-20',
    code: productCode,
    warehouses: [
      { name: 'Bodega Principal', amount: '150 kg' },
      { name: 'Bodega Norte', amount: '75 kg' },
      { name: 'Bodega Sur', amount: '200 kg' },
      { name: 'Bodega Este', amount: '0 kg' },
    ],

  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-green-500 flex-col w-full justify-between">
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />
      
      {/* Header */}
      <View className="flex-row items-center p-4 pb-0">
        <TouchableOpacity 
          onPress={handleGoBack}
          className="items-center"
        >
          <ArrowLeft size={18} color="white" />
          <Text className="text-white font-bold text-sm mt-2">VOLVER</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View className="justify-around px-6 py-4 h-[90%] bg-red-400">
        <View className="bg-white rounded-3xl p-6 shadow-lg flex-1 ">
          {/* Logo Image */}
          <View className="items-center mb-6 max-h-[200px]">
            <Image 
              source={require('../assets/ailow.png')}
              className="max-w-[200px] max-h-20"
              resizeMode="contain"
            />
          </View>

          {/* Product Title */}
            <View className="items-center mb-8">
                {/* Product Title
              <View className="w-16 h-16 bg-blue-100 rounded-3xl items-center justify-center mb-4">
                <Package size={32} color="#3b82f6" />
              </View> */}
              <Text className="text-2xl font-bold text-gray-800 text-center mb-2">
                {productData.name}
              </Text>
              <Text className="text-lg text-gray-600 text-center">
                Código: {productData.code}
              </Text>
            </View>

          <ScrollView className="flex-1" showsVerticalScrollIndicator={true}>
            

            {/* Container Info (only if scanned) */}
            {scannedContainer === 'true' && containerAmount && (
              <View className="bg-green-50 border border-green-200 p-6 rounded-2xl mb-6">
                <View className="flex-row items-center mb-2">
                  <Package size={24} color="#22c55e" />
                  <Text className="text-green-700 font-bold text-lg ml-3">
                    Contenedor Escaneado
                  </Text>
                </View>
                <Text className="text-green-600 text-xl font-semibold">
                  {containerAmount}
                </Text>
              </View>
            )}

            {/* Warehouse Inventory */}
            <View className="mb-6">
              <View className="flex-row items-center mb-4">
                <Warehouse size={24} color="#6b7280" />
                <Text className="text-gray-800 font-bold text-xl ml-3">
                  Inventario por Bodega
                </Text>
              </View>
              
              <View className="space-y-3">
                {productData.warehouses.map((warehouse, index) => (
                  <View 
                    key={index}
                    className={`p-6 rounded-xl border ${
                      warehouse.amount === '0 kg' 
                        ? 'bg-red-50 border-red-200' 
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <View className="flex-row justify-between items-center">
                      <Text className="text-gray-800 font-semibold text-lg">
                        {warehouse.name}
                      </Text>
                      <Text className={`font-bold text-lg ${
                        warehouse.amount === '0 kg' 
                          ? 'text-red-600' 
                          : 'text-gray-800'
                      }`}>
                        {warehouse.amount}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            {/* Total Inventory */}
            <View className="bg-blue-50 border border-blue-200 p-6 rounded-2xl">
              <View className="flex-row justify-between items-center">
                <Text className="text-blue-700 font-bold text-xl">
                  Total Disponible
                </Text>
                <Text className="text-blue-600 font-bold text-2xl">
                  425 kg
                </Text>
              </View>
            </View>
          </ScrollView>

          {/* Back Button */}
          <TouchableOpacity
            onPress={handleGoBack}
            className="bg-green-500 p-4 rounded-xl mt-6"
          >
            <Text className="text-white font-bold text-lg text-center">
              VOLVER
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom spacer */}
      <View className="h-16" />
    </SafeAreaView>
  );
}