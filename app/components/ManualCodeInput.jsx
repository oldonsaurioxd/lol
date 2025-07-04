import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
} from 'react-native';
import { X } from 'lucide-react-native';

const ManualCodeInput = ({ visible, onClose, onConfirm }) => {
  const [code, setCode] = useState('');

  const handleConfirm = () => {
    if (code.trim()) {
      onConfirm(code.trim());
      setCode('');
    }
  };

  const handleClose = () => {
    setCode('');
    onClose();
  };

  const numbers = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['⌫', '0', '✓']
  ];

  const handleNumberPress = (num) => {
    if (num === '⌫') {
      setCode(prev => prev.slice(0, -1));
    } else if (num === '✓') {
      handleConfirm();
    } else {
      setCode(prev => prev + num);
    }
  };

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
            <Text className="text-2xl font-bold text-gray-800">Ingrese el código del producto</Text>
            <TouchableOpacity
              onPress={handleClose}
              className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
            >
              <X size={20} color="#6b7280" />
            </TouchableOpacity>
          </View>
          
          {/* Code display */}
          <View className="bg-gray-50 p-4 rounded-xl mb-8">
            <Text className="text-2xl font-bold text-gray-800 text-center min-h-8">
              {code || 'Ingrese el código...'}
            </Text>
          </View>

          {/* Numeric keypad */}
          <View className="flex-1 justify-center">
            <View className="space-y-4">
              {numbers.map((row, rowIndex) => (
                <View key={rowIndex} className="flex-row justify-center space-x-8">
                  {row.map((num) => (
                    <TouchableOpacity
                      key={num}
                      onPress={() => handleNumberPress(num)}
                      className={`w-16 h-16 rounded-full items-center justify-center active:opacity-80 ${
                        num === '✓' && code.length > 0
                          ? 'bg-green-500'
                          : num === '✓'
                          ? 'bg-gray-300'
                          : 'bg-gray-100 active:bg-gray-200'
                      }`}
                      disabled={num === '✓' && code.length === 0}
                    >
                      <Text className={`text-2xl font-semibold ${
                        num === '✓' && code.length > 0
                          ? 'text-white'
                          : 'text-gray-800'
                      }`}>
                        {num}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ))}
            </View>
          </View>

          {/* Cancel button */}
          <TouchableOpacity
            onPress={handleClose}
            className="bg-gray-200 p-3 rounded-xl mt-4"
          >
            <Text className="text-gray-700 font-semibold text-center">Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default ManualCodeInput;