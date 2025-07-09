import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { X, Scale } from 'lucide-react-native';

const WeightModal = ({ visible, product, onClose, onConfirm }) => {
  const [currentWeight, setCurrentWeight] = useState(0);
  const [isWeighing, setIsWeighing] = useState(false);
  const [finalWeight, setFinalWeight] = useState(0);

  // Mock weight simulation
  useEffect(() => {
    if (visible && product) {
      setCurrentWeight(0);
      setIsWeighing(true);
      setFinalWeight(0);
      
      // Generate random target weight (slightly more than needed to simulate real weighing)
      const targetWeight = product.needed - product.current + (Math.random() * 0.5);
      const increment = targetWeight / 30; // 30 steps to reach target
      let step = 0;
      
      const interval = setInterval(() => {
        step++;
        const newWeight = Math.min(increment * step, targetWeight);
        setCurrentWeight(newWeight);
        
        if (step >= 30) {
          setIsWeighing(false);
          setFinalWeight(newWeight);
          clearInterval(interval);
        }
      }, 100);
      
      return () => clearInterval(interval);
    }
  }, [visible, product]);

  const handleConfirm = () => {
    onConfirm(finalWeight);
  };

  const handleClose = () => {
    setCurrentWeight(0);
    setIsWeighing(false);
    setFinalWeight(0);
    onClose();
  };

  if (!product) return null;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View className="flex-1 justify-center items-center bg-black/60 p-4">
        <View className="bg-white rounded-3xl w-4/5 h-4/5 p-8">
          {/* Header with close button */}
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-2xl font-bold text-gray-800">Pesar Producto</Text>
            <TouchableOpacity
              onPress={handleClose}
              className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
            >
              <X size={20} color="#6b7280" />
            </TouchableOpacity>
          </View>
          
          {/* Product Info */}
          <View className="items-center mb-8">
            <Text className="text-3xl font-bold text-gray-800 text-center mb-2">
              {product.name}
            </Text>
            <Text className="text-xl text-gray-600 text-center">
              Necesario: {(product.needed - product.current).toFixed(2)} {product.unit}
            </Text>
          </View>

          {/* Weight Display */}
          <View className="items-center mb-8 flex-1 justify-center ">
            <View className="w-24 h-24 bg-blue-100 rounded-full items-center justify-center mb-6">
              <Scale size={48} color="#3b82f6" />
            </View>
            
            <View className={`p-8 rounded-3xl border-4 ${
              isWeighing ? 'border-blue-500 bg-blue-50' : 'border-green-500 bg-green-50'
            }`}>
              <Text className={`text-6xl font-bold text-center ${
                isWeighing ? 'text-blue-600' : 'text-green-600'
              }`}>
                {currentWeight.toFixed(2)}
              </Text>
              <Text className={`text-2xl font-semibold text-center mt-2 ${
                isWeighing ? 'text-blue-600' : 'text-green-600'
              }`}>
                {product.unit}
              </Text>
            </View>
            
            {isWeighing && (
              <Text className="text-blue-600 font-semibold mt-4 animate-pulse">
                Pesando...
              </Text>
            )}
            {!isWeighing && finalWeight > 0 && (
              <Text className="text-transparent font-semibold mt-4">
                Peso final: {finalWeight.toFixed(2)} {product.unit}
              </Text>
            )}
          </View>

          {/* Action Buttons */}
          <View className="flex-row justify-center space-x-4">
            <TouchableOpacity
              onPress={handleClose}
              className="bg-gray-200 p-4 rounded-xl flex-1 max-w-[40%]"
            >
              <Text className="text-gray-700 font-bold text-lg text-center">
                CANCELAR
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleConfirm}
              disabled={isWeighing || finalWeight === 0}
              className={`p-4 rounded-xl flex-1 max-w-[40%] ${
                !isWeighing && finalWeight > 0 ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <Text className="text-white font-bold text-lg text-center">
                SIGUIENTE
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default WeightModal;