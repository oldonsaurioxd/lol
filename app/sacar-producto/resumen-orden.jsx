import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { 
  ClipboardCheck, 
  Send, 
  ArrowLeft, 
  Warehouse, 
  Building2, 
  Home, 
  Factory,
  User,
  UserCheck,
  Users,
  Crown
} from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import ConfirmationModal from '../components/ConfirmationModal';

export default function ResumenOrden() {
  const router = useRouter();
  const { orderId, orderName, productsData } = useLocalSearchParams();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [summaryData, setSummaryData] = useState([]);

  // Warehouse configurations with distinct icons
  const warehouseConfig = {
    'Bodega AQ': { icon: Warehouse, color: '#3b82f6', bgColor: '#dbeafe' },
    'Bodega Norte': { icon: Building2, color: '#10b981', bgColor: '#d1fae5' },
    'Bodega Sur': { icon: Home, color: '#f59e0b', bgColor: '#fef3c7' },
    'Bodega Central': { icon: Factory, color: '#8b5cf6', bgColor: '#ede9fe' }
  };

  // Operator configurations with distinct icons
  const operatorConfig = {
    'Juan Pérez': { icon: User, color: '#ef4444', bgColor: '#fee2e2' },
    'María García': { icon: UserCheck, color: '#06b6d4', bgColor: '#cffafe' },
    'Carlos López': { icon: Users, color: '#84cc16', bgColor: '#ecfccb' },
    'Ana Martínez': { icon: Crown, color: '#f97316', bgColor: '#fed7aa' }
  };

  useEffect(() => {
    // Parse the products data and add warehouse/operator info
    let products = [];
    try {
      products = productsData ? JSON.parse(productsData) : [];
    } catch (error) {
      console.error('Error parsing products data:', error);
    }

    const warehouses = Object.keys(warehouseConfig);
    const operators = Object.keys(operatorConfig);

    const summaryWithDetails = products
      .filter(product => product.current > 0) // Only show products that were actually scanned
      .map((product, index) => ({
        id: product.id,
        name: product.name,
        quantity: product.current,
        unit: product.unit,
        warehouse: warehouses[index % warehouses.length],
        operator: operators[index % operators.length]
      }));

    setSummaryData(summaryWithDetails);
  }, [productsData]);

  const handleGoBack = () => {
    setShowConfirmation(true);
  };

  const handleConfirmBack = () => {
    setShowConfirmation(false);
    router.back();
  };

  const handleSend = () => {
    console.log('Sending summary data:', summaryData);
    router.push('/mainMenu');
  };

  const getWarehouseConfig = (warehouse) => {
    return warehouseConfig[warehouse] || warehouseConfig['Bodega AQ'];
  };

  const getOperatorConfig = (operator) => {
    return operatorConfig[operator] || operatorConfig['Juan Pérez'];
  };

  return (
    <SafeAreaView className="flex-1 bg-green-500" style={{ padding: 8 }}>
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />
      
      <View className="flex-1 bg-white rounded-2xl">
        {/* Compact Header */}
        <View className="flex-row items-center justify-between p-4 border-b border-gray-200">
          <View className="flex-row items-center flex-1">
            <View className="w-12 h-12 bg-green-100 rounded-xl items-center justify-center mr-4">
              <ClipboardCheck size={24} color="#22c55e" />
            </View>
            <View>
              <Text className="text-2xl font-bold text-gray-800">RESUMEN</Text>
              <Text className="text-base text-gray-600">{orderName} ({orderId})</Text>
            </View>
          </View>
          
          <View className="bg-green-100 px-4 py-2 rounded-xl">
            <Text className="text-green-700 font-bold text-lg">
              {summaryData.length} productos
            </Text>
          </View>
        </View>

        {/* Column Headers */}
        <View className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <View className="flex-row items-center">
            <View className="flex-1 max-w-1/4 mr-4">
              <Text className="text-lg font-bold text-gray-700">Producto</Text>
            </View>
            <View className="flex-1 max-w-[15%] mr-4 items-center ">
              <Text className="text-lg font-bold text-gray-700">Cantidad</Text>
            </View>
            <View className="flex-1 max-w-[15%]     mr-4 items-center ">
              <Text className="text-lg font-bold text-gray-700">Bodega</Text>
            </View>
            <View className="flex-1 max-w-[15%] items-center">
              <Text className="text-lg font-bold text-gray-700">Operador</Text>
            </View>
          </View>
        </View>

        {/* Products List */}
        <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
          {summaryData.length > 0 ? (
            <View className="space-y-3">
              {summaryData.map((item) => {
                const warehouseConfig = getWarehouseConfig(item.warehouse);
                const operatorConfig = getOperatorConfig(item.operator);
                const WarehouseIcon = warehouseConfig.icon;
                const OperatorIcon = operatorConfig.icon;

                return (
                  <View 
                    key={item.id}
                    className="bg-white border-2 border-gray-200 rounded-2xl p-4 shadow-sm"
                  >
                    <View className="flex-row items-center">
                      {/* Product Name */}
                      <View className="flex-1 max-w-1/4 mr-4">
                        <Text className="text-lg font-bold text-gray-800 leading-tight">
                          {item.name}
                        </Text>
                      </View>
                      
                      {/* Quantity */}
                      <View className="flex-1 max-w-[15%] mr-4 items-center ">
                        <Text className="text-xl font-bold text-green-600">
                          {item.quantity.toFixed(2)}
                        </Text>
                        <Text className="text-sm text-gray-600 font-semibold">
                          {item.unit}
                        </Text>
                      </View>
                      
                      {/* Warehouse */}
                      <View className="flex-1 max-w-[15%]     mr-4 items-center">
                        <View 
                          className="w-10 h-10 rounded-xl items-center justify-center mb-1"
                          style={{ backgroundColor: warehouseConfig.bgColor }}
                        >
                          <WarehouseIcon size={20} color={warehouseConfig.color} />
                        </View>
                        <Text className="text-sm font-bold text-gray-800 text-center leading-tight">
                          {item.warehouse.replace('Bodega ', '')}
                        </Text>
                      </View>
                      
                      {/* Operator */}
                      <View className="flex-1 max-w-[15%] items-center  ">
                        <View 
                          className="w-10 h-10 rounded-xl items-center justify-center mb-1"
                          style={{ backgroundColor: operatorConfig.bgColor }}
                        >
                          <OperatorIcon size={20} color={operatorConfig.color} />
                        </View>
                        <Text className="text-sm font-bold text-gray-800 text-center leading-tight">
                          {item.operator.split(' ')[0]}
                        </Text>
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          ) : (
            <View className="flex-1 items-center justify-center p-12">
              <Text className="text-xl text-gray-500 text-center">
                No hay productos procesados para mostrar
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Action Buttons */}
        <View className="flex-row justify-center space-x-6 p-6 border-t border-gray-200">
          <TouchableOpacity
            onPress={handleGoBack}
            className="bg-gray-500 p-4 rounded-2xl flex-row items-center justify-center flex-1 max-w-[40%]"
          >
            <ArrowLeft size={24} color="white" />
            <Text className="text-white font-bold text-lg ml-2">
              VOLVER
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSend}
            disabled={summaryData.length === 0}
            className={`p-4 rounded-2xl flex-row items-center justify-center flex-1 max-w-[40%] ${
              summaryData.length > 0 ? 'bg-green-500' : 'bg-gray-300'
            }`}
          >
            <Send size={24} color="white" />
            <Text className="text-white font-bold text-lg ml-2">
              ENVIAR
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Confirmation Modal */}
      <ConfirmationModal
        visible={showConfirmation}
        title="Volver al Escaneo"
        message="¿Está seguro que desea volver? Podrá regresar a este resumen después."
        onConfirm={handleConfirmBack}
        onCancel={() => setShowConfirmation(false)}
        confirmText="Volver"
        cancelText="Quedarse"
      />
    </SafeAreaView>
  );
}