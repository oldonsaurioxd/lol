import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { AlertTriangle } from 'lucide-react-native';

const ConfirmationModal = ({ 
  visible, 
  title, 
  message, 
  onConfirm, 
  onCancel,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar'
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View className="flex-1 justify-center items-center bg-black/60 p-4">
        <View className="bg-white rounded-3xl w-4/5 max-w-md p-8">
          {/* Icon */}
          <View className="items-center mb-6">
            <View className="w-16 h-16 bg-orange-100 rounded-full items-center justify-center">
              <AlertTriangle size={32} color="#f97316" />
            </View>
          </View>

          {/* Title */}
          <Text className="text-2xl font-bold text-gray-800 text-center mb-4">
            {title}
          </Text>
          
          {/* Message */}
          <Text className="text-lg text-gray-600 text-center mb-8 leading-relaxed">
            {message}
          </Text>

          {/* Action Buttons */}
          <View className="flex-row justify-center space-x-4">
            <TouchableOpacity
              onPress={onCancel}
              className="bg-gray-200 p-4 rounded-xl flex-1"
            >
              <Text className="text-gray-700 font-bold text-lg text-center">
                {cancelText}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onConfirm}
              className="bg-red-500 p-4 rounded-xl flex-1"
            >
              <Text className="text-white font-bold text-lg text-center">
                {confirmText}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ConfirmationModal;