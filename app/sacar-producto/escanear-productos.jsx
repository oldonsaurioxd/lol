import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { ArrowLeft, Package, Scan } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import WeightModal from '../components/WeightModal';
import ConfirmationModal from '../components/ConfirmationModal';

export default function EscanearProductos() {
  const router = useRouter();
  const { orderId, orderName } = useLocalSearchParams();
  const [products, setProducts] = useState([]);
  const [showWeightModal, setShowWeightModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmationType, setConfirmationType] = useState(''); // 'back' or 'incomplete'

  // Mock products data for the order
  const mockProducts = [
    {
      id: 1,
      name: 'Fertilizante NPK 20-20-20',
      needed: 6.0,
      current: 0,
      unit: 'KG',
      status: 'pending'
    },
    {
      id: 2,
      name: 'Sulfato de Potasio',
      needed: 0.43,
      current: 0,
      unit: 'L',
      status: 'pending'
    },
    {
      id: 3,
      name: 'Urea Granulada',
      needed: 2.5,
      current: 0,
      unit: 'KG',
      status: 'pending'
    },
    {
      id: 4,
      name: 'Micronutrientes Líquidos',
      needed: 1.2,
      current: 0,
      unit: 'L',
      status: 'pending'
    },
    {
      id: 5,
      name: 'Quelato de Hierro',
      needed: 0.8,
      current: 0,
      unit: 'KG',
      status: 'pending'
    }
  ];

  useEffect(() => {
    setProducts(mockProducts);
  }, []);

  const handleGoBack = () => {
    setConfirmationType('back');
    setShowConfirmation(true);
  };

  const handleNext = () => {
    const allCompleted = products.every(p => p.status === 'completed');
    
    if (!allCompleted) {
      setConfirmationType('incomplete');
      setShowConfirmation(true);
    } else {
      // Navigate to summary page
      router.push({
        pathname: '/sacar-producto/resumen-orden',
        params: { 
          orderId,
          orderName,
          productsData: JSON.stringify(products)
        }
      });
    }
  };

  const handleConfirmAction = () => {
    setShowConfirmation(false);
    if (confirmationType === 'incomplete') {
      // Navigate to summary even if incomplete
      router.push({
        pathname: '/sacar-producto/resumen-orden',
        params: { 
          orderId,
          orderName,
          productsData: JSON.stringify(products)
        }
      });
    } else {
      // Go back
      router.back();
    }
  };

  const handleScanProduct = () => {
    // Simulate automatic product detection - pick first incomplete product
    const nextProduct = products.find(p => p.status !== 'completed');
    if (nextProduct) {
      setSelectedProduct(nextProduct);
      setShowWeightModal(true);
    }
  };

  const handleWeightConfirm = (weight) => {
    if (selectedProduct && weight > 0) {
      setProducts(prevProducts => 
        prevProducts.map(p => {
          if (p.id === selectedProduct.id) {
            const newCurrent = p.current + weight; // Allow exceeding needed amount
            const status = newCurrent >= p.needed ? 'completed' : 'partial';
            
            return { ...p, current: newCurrent, status };
          }
          return p;
        })
      );
    }
    setShowWeightModal(false);
    setSelectedProduct(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 border-green-300';
      case 'partial':
        return 'bg-yellow-100 border-yellow-300';
      default:
        return 'bg-gray-100 border-gray-300';
    }
  };

  const getProgressBarColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'partial':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-300';
    }
  };

  const getProgressPercentage = (current, needed) => {
    return Math.min((current / needed) * 100, 100);
  };

  const completedCount = products.filter(p => p.status === 'completed').length;
  const totalCount = products.length;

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
          
          <View className="flex-1 items-center">
            <Text className="text-2xl font-bold text-gray-800">
              ESCANEA LOS PRODUCTOS
            </Text>
            <Text className="text-lg text-gray-600">
              {orderName} ({orderId})
            </Text>
          </View>
          
          <View className="w-20" />
        </View>

        {/* Progress Summary */}
        <View className="p-6 bg-green-50 border-b border-green-200">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-green-700 font-bold text-lg">
              Progreso: {completedCount}/{totalCount} productos
            </Text>
            <Text className="text-green-600 font-bold text-xl">
              {Math.round((completedCount / totalCount) * 100)}%
            </Text>
          </View>
          <View className="w-full bg-green-200 rounded-full h-3">
            <View 
              className="h-3 bg-green-500 rounded-full"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            />
          </View>
        </View>

        {/* Products List */}
        <ScrollView className="flex-1 p-6" showsVerticalScrollIndicator={false}>
          <View className="space-y-4">
            {products.map((product) => (
              <View
                key={product.id}
                className={`p-6 rounded-2xl border-2 ${getStatusColor(product.status)}`}
              >
                <View className="flex-row items-center justify-between mb-4">
                  {/* Product Name */}
                  <View className="flex-1 mr-6">
                    <Text className="text-xl font-bold text-gray-800 mb-2">
                      {product.name}
                    </Text>
                  </View>
                  
                  {/* Current Content */}
                  <View className="items-end">
                    <Text className="text-2xl font-bold text-gray-800">
                      {product.current.toFixed(2)} de {product.needed.toFixed(2)}{product.unit}
                    </Text>
                    <Text className={`text-lg font-bold ${
                      product.status === 'completed' ? 'text-green-600' :
                      product.status === 'partial' ? 'text-yellow-600' : 'text-gray-500'
                    }`}>
                      {product.status === 'completed' ? 'Completado' :
                       product.status === 'partial' ? 'En progreso' : 'Pendiente'}
                    </Text>
                  </View>
                </View>
                
                {/* Progress bar */}
                <View className="w-full bg-gray-200 rounded-full h-4">
                  <View 
                    className={`h-4 rounded-full ${getProgressBarColor(product.status)}`}
                    style={{ width: `${getProgressPercentage(product.current, product.needed)}%` }}
                  />
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Scanning Button */}
        <View className="p-6 border-t border-gray-200">
          <TouchableOpacity
            onPress={handleScanProduct}
            className="bg-blue-500 p-5 rounded-2xl flex-row items-center justify-center mb-6"
            disabled={completedCount === totalCount}
          >
            <Scan size={28} color="white" />
            <Text className="text-white font-bold text-xl ml-3">
              {completedCount === totalCount ? 'TODOS COMPLETADOS' : 'ESCANEAR PRODUCTO'}
            </Text>
          </TouchableOpacity>

          {/* Action Buttons */}
          <View className="flex-row justify-center space-x-6">
            <TouchableOpacity
              onPress={handleGoBack}
              className="bg-red-500 p-5 rounded-2xl flex-1 max-w-[40%]"
            >
              <Text className="text-white font-bold text-xl text-center">
                CANCELAR
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleNext}
              className="bg-green-500 p-5 rounded-2xl flex-1 max-w-[40%]"
            >
              <Text className="text-white font-bold text-xl text-center">
                SIGUIENTE
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Weight Modal */}
      <WeightModal
        visible={showWeightModal}
        product={selectedProduct}
        onClose={() => {
          setShowWeightModal(false);
          setSelectedProduct(null);
        }}
        onConfirm={handleWeightConfirm}
      />

      {/* Confirmation Modal */}
      <ConfirmationModal
        visible={showConfirmation}
        title={confirmationType === 'back' ? 'Cancelar Proceso' : 'Proceso Incompleto'}
        message={
          confirmationType === 'back' 
            ? '¿Está seguro que desea cancelar? Todo el progreso se perderá.'
            : 'No todos los productos han sido procesados. ¿Desea continuar de todas formas?'
        }
        onConfirm={handleConfirmAction}
        onCancel={() => setShowConfirmation(false)}
        confirmText={confirmationType === 'back' ? 'Cancelar' : 'Continuar'}
        cancelText={confirmationType === 'back' ? 'Continuar' : 'Seguir Escaneando'}
      />
    </SafeAreaView>
  );
}