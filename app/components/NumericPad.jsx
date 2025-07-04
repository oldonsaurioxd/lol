import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { X } from 'lucide-react-native';

const NumericPad = ({ visible, onClose, onNumberPress, onDelete, onConfirm, password }) => {
  const numbers = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['⌫', '0', '✓']
  ];

  const isPasswordComplete = password.length === 6;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center items-center bg-black/60 p-4">
        <View className="bg-white rounded-3xl w-4/5 h-5/6 p-8">
          {/* Header with cancel button */}
          <View className="flex-row justify-between items-center mb-6">
            <TouchableOpacity
              
              className="w-10 h-10  rounded-full items-center justify-center invisible"
            >
              <X size={20} color="transparent" />
            </TouchableOpacity>
            <Text className="text-2xl font-bold text-gray-800 text-center ">Ingrese su contraseña</Text>
            <TouchableOpacity
              onPress={onClose}
              className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
            >
              <X size={20} color="#6b7280" />
            </TouchableOpacity>
          </View>
          
          {/* Password dots display */}
          <View className="flex-row justify-center mb-8">
            {[...Array(6)].map((_, index) => (
              <View
                key={index}
                className={`w-4 h-4 rounded-full mx-2 ${
                  index < password.length ? 'bg-green-500' : 'bg-gray-200'
                }`}
              />
            ))}
          </View>

          {/* Numeric keypad */}
          <View className="flex-1 justify-center">
            <View className="space-y-4">
              {numbers.map((row, rowIndex) => (
                <View key={rowIndex} className="flex-row justify-center space-x-8">
                  {row.map((num) => (
                    <TouchableOpacity
                      key={num}
                      onPress={() => {
                        if (num === '⌫') {
                          onDelete();
                        } else if (num === '✓') {
                          onConfirm();
                        } else {
                          onNumberPress(num);
                        }
                      }}
                      className={`w-16 h-16 rounded-full items-center justify-center active:opacity-80 ${
                        num === '✓' && isPasswordComplete
                          ? 'bg-green-500'
                          : num === '✓'
                          ? 'bg-gray-300'
                          : 'bg-gray-100 active:bg-gray-200'
                      }`}
                      disabled={num === '✓' && !isPasswordComplete}
                    >
                      <Text className={`text-2xl font-semibold ${
                        num === '✓' && isPasswordComplete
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
            onPress={onClose}
            className="bg-gray-200 p-3 rounded-xl mt-4"
          >
            <Text className="text-gray-700 font-semibold text-center">Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default NumericPad;