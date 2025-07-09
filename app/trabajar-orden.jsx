import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { ArrowLeft, ClipboardList, ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import ConfirmationModal from './components/ConfirmationModal';

export default function TrabajarOrden() {
  const router = useRouter();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Mock orders data
  const mockOrders = [
    {
      id: 'ORD-001',
      name: 'Riego Paltos',
      products: ['Fertilizante NPK', 'Sulfato de Potasio', 'Urea', 'Micronutrientes', 'Quelato de Hierro', 'Ácido Bórico'],
      status: 'pending',
      totalProducts: 6
    },
    {
      id: 'ORD-002', 
      name: 'Fumigación Viñedos',
      products: ['Fungicida Cobre', 'Insecticida Orgánico'],
      status: 'pending',
      totalProducts: 2
    },
    {
      id: 'ORD-003',
      name: 'Nutrición Cítricos',
      products: ['Quelato de Hierro', 'Ácido Bórico', 'Sulfato de Zinc', 'Nitrato de Calcio', 'Magnesio'],
      status: 'pending',
      totalProducts: 5
    },
    {
      id: 'ORD-004',
      name: 'Control Malezas',
      products: ['Glifosato', 'Herbicida Selectivo', 'Surfactante', 'Adherente'],
      status: 'pending',
      totalProducts: 4
    },
    {
      id: 'ORD-005',
      name: 'Fertilización Maíz',
      products: ['Urea Granulada', 'Superfosfato', 'Cloruro de Potasio'],
      status: 'pending',
      totalProducts: 3
    }
  ];

  useEffect(() => {
    setOrders(mockOrders);
  }, []);

  const handleGoBack = () => {
    setShowConfirmation(true);
  };

  const handleConfirmBack = () => {
    setShowConfirmation(false);
    router.back();
  };

  const handleOrderSelect = (order) => {
    setSelectedOrder(order);
  };

  const handleNext = () => {
    if (selectedOrder) {
      router.push({
        pathname: '/escanear-productos',
        params: { 
          orderId: selectedOrder.id,
          orderName: selectedOrder.name
        }
      });
    }
  };

  const handleCancel = () => {
    setShowConfirmation(true);
  };

  const renderProductList = (products, totalProducts) => {
    const displayProducts = products.slice(0, 3);
    const hasMore = totalProducts > 3;

    return (
      <View className="mt-2">
        {displayProducts.map((product, index) => (
          <Text key={index} className="text-gray-600 text-base leading-relaxed">
            • {product}
          </Text>
        ))}
        {hasMore && (
          <Text className="text-gray-600 text-base">
            • ... y {totalProducts - 3} más
          </Text>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-green-500" style={{ padding: 8 }}>
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />
      
      <View className="flex-1 bg-white rounded-2xl">
        {/* Header */}
        <View className="flex-row items-center justify-between p-6 border-b border-gray-200">
          <TouchableOpacity 
            onPress={handleGoBack}
            className="flex-row items-center"
          >
            <ArrowLeft size={24} color="#22c55e" />
            <Text className="text-green-500 font-bold text-lg ml-3">VOLVER</Text>
          </TouchableOpacity>
          
          <View className="flex-row items-center">
            <ClipboardList size={28} color="#22c55e" />
            <Text className="text-2xl font-bold text-gray-800 ml-3">
              ÓRDENES DE APLICACIÓN
            </Text>
          </View>
          
          <View className="w-20" />
        </View>

        {/* Orders List */}
        <ScrollView className="flex-1 p-6" showsVerticalScrollIndicator={false}>
          <View className="space-y-4">
            {orders.map((order) => (
              <TouchableOpacity
                key={order.id}
                onPress={() => handleOrderSelect(order)}
                className={`p-6 rounded-2xl border-2 ${
                  selectedOrder?.id === order.id
                    ? 'bg-green-50 border-green-500'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <View className="flex-row">
                  {/* Order ID and Count */}
                  <View className="w-28 items-center mr-6">
                    <Text className="text-lg font-bold text-gray-800 mb-2">
                      {order.id}
                    </Text>
                    <View className={`px-4 py-2 rounded-full ${
                      selectedOrder?.id === order.id ? 'bg-green-200' : 'bg-gray-200'
                    }`}>
                      <Text className={`text-sm font-bold ${
                        selectedOrder?.id === order.id ? 'text-green-700' : 'text-gray-600'
                      }`}>
                        {order.totalProducts} productos
                      </Text>
                    </View>
                  </View>
                  
                  {/* Order Name */}
                  <View className="flex-1 mr-6">
                    <Text className="text-xl font-bold text-gray-800 mb-2">
                      {order.name}
                    </Text>
                  </View>
                  
                  {/* Products List */}
                  <View className="flex-1 mr-4">
                    <Text className="text-sm text-gray-500 mb-1 font-semibold">Productos:</Text>
                    {renderProductList(order.products, order.totalProducts)}
                  </View>
                  
                  {/* Selection Indicator */}
                  <View className="w-8 items-center justify-center">
                    {selectedOrder?.id === order.id && (
                      <ChevronRight size={24} color="#22c55e" />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Action Buttons */}
        <View className="flex-row justify-center space-x-6 p-6 border-t border-gray-200">
          <TouchableOpacity
            onPress={handleCancel}
            className="bg-red-500 p-5 rounded-2xl flex-1 max-w-[40%]"
          >
            <Text className="text-white font-bold text-xl text-center">
              CANCELAR
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleNext}
            disabled={!selectedOrder}
            className={`p-5 rounded-2xl flex-1 max-w-[40%] ${
              selectedOrder ? 'bg-green-500' : 'bg-gray-300'
            }`}
          >
            <Text className="text-white font-bold text-xl text-center">
              SIGUIENTE
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Confirmation Modal */}
      <ConfirmationModal
        visible={showConfirmation}
        title="Cancelar Proceso"
        message="¿Está seguro que desea salir? Todo el progreso se perderá."
        onConfirm={handleConfirmBack}
        onCancel={() => setShowConfirmation(false)}
      />
    </SafeAreaView>
  );
}