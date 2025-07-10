import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image, // Keep Image import if you plan to re-enable logo
  ScrollView,
} from 'react-native';
import { ArrowLeft, Package, Warehouse } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function ProductInfo() {
  const router = useRouter();
  // Retrieve the 'product' object from route parameters
  const params = useLocalSearchParams();
  const product = params.product ? JSON.parse(params.product) : null;

  // Handle cases where product data might be missing (e.g., direct navigation)
  if (!product) {
    // You might want to navigate back or show an error message
    console.warn('Product data not found in params. Navigating back.');
    router.replace('/consultar-producto'); // Go back to the product search screen
    return (
      <SafeAreaView className="flex-1 bg-green-500 justify-center items-center">
        <StatusBar barStyle="light-content" backgroundColor="#22c55e" />
        <Text className="text-white text-lg">Cargando información del producto...</Text>
        {/* Or a more explicit error message */}
      </SafeAreaView>
    );
  }

  // Calculate total available amount dynamically
  // Assuming amounts are in "X kg" format and can be parsed
  const calculateTotalAvailable = (warehouses) => {
    let total = 0;
    warehouses.forEach(wh => {
      const amountMatch = wh.amount.match(/(\d+)\s*(kg|L|sacos)/i);
      if (amountMatch) {
        total += parseInt(amountMatch[1], 10);
      }
    });
    // You might want to return the unit (kg, L, etc.) dynamically as well
    // For simplicity, assuming 'kg' if the primary unit is kg.
    // If units vary, you'd need more complex logic.
    return `${total} kg`; // Defaulting to kg for display
  };

  const totalAvailableAmount = calculateTotalAvailable(product.warehouses);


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
      <View className="justify-around px-6 py-4 h-[90%]">
        <View className="bg-white rounded-3xl p-6 shadow-lg flex-1 ">
          {/* Product Title */}
          <View className="items-center mb-8">
            <Text className="text-2xl font-bold text-gray-800 text-center mb-2">
              {product.name}
            </Text>
            <Text className="text-lg text-gray-600 text-center">
              Código: {product.code}
            </Text>
          </View>

          <ScrollView className="flex-1" showsVerticalScrollIndicator={true}>

            {/* Container Info (only if scanned) */}
            {product.scannedContainer && product.containerAmount && (
              <View className="bg-green-50 border border-green-200 p-6 rounded-2xl mb-6">
                <View className="flex-row items-center mb-2">
                  <Package size={24} color="#22c55e" />
                  <Text className="text-green-700 font-bold text-lg ml-3">
                    Contenedor Escaneado
                  </Text>
                </View>
                <Text className="text-green-600 text-xl font-semibold">
                  {product.containerAmount}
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
                {product.warehouses.map((warehouse, index) => (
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
                  {totalAvailableAmount}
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
