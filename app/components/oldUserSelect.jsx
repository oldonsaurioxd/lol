import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import { User, X } from 'lucide-react-native';

const users = [
  { id: 1, name: 'Juan Pérez', role: 'Administrador' },
  { id: 2, name: 'María García', role: 'Supervisor' },
  { id: 3, name: 'Carlos López', role: 'Operador' },
  { id: 4, name: 'Ana Martínez', role: 'Supervisor' },
  { id: 5, name: 'Luis Rodríguez', role: 'Operador' },
  { id: 6, name: 'Carmen Sánchez', role: 'Administrador' },
  { id: 7, name: 'Pedro Jiménez', role: 'Operador' },
  { id: 8, name: 'Laura Torres', role: 'Supervisor' },
  { id: 9, name: 'Roberto Díaz', role: 'Operador' },
  { id: 10, name: 'Elena Vargas', role: 'Supervisor' },
  { id: 11, name: 'Miguel Castro', role: 'Administrador' },
  { id: 12, name: 'Sofia Herrera', role: 'Operador' },
];

const UserSelect = ({ visible, onClose, onSelectUser, selectedUser }) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center items-center bg-black/60 p-4">
        <View className="bg-white rounded-3xl w-4/5 h-4/5 p-6">
          {/* Header with cancel button */}
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-2xl font-bold text-gray-800">Seleccionar Usuario</Text>
            <TouchableOpacity
              onPress={onClose}
              className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
            >
              <X size={20} color="#6b7280" />
            </TouchableOpacity>
          </View>
          
          <ScrollView className="flex-1 pb-4" showsVerticalScrollIndicator={false}>
            {users.map((user) => (
              <TouchableOpacity
                key={user.id}
                onPress={() => onSelectUser(user)}
                className={`p-4 rounded-xl mb-3 border ${
                  selectedUser?.id === user.id
                    ? 'bg-green-50 border-green-500'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <View className="flex-row items-center">
                  <View className="w-10 h-10 bg-green-500 rounded-full items-center justify-center mr-3">
                    <User size={20} color="white" />
                  </View>
                  <View className="flex-1">
                    <Text className="font-semibold text-gray-800">{user.name}</Text>
                    <Text className="text-sm text-gray-500">{user.role}</Text>
                  </View>
                  {selectedUser?.id === user.id && (
                    <View className="w-6 h-6 bg-green-500 rounded-full items-center justify-center">
                      <Text className="text-white text-xs">✓</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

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

export default UserSelect;