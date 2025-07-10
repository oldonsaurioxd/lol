import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  ActivityIndicator,
  Button,
} from 'react-native';
import { User, X } from 'lucide-react-native';

// Import your centralized API function
import { fetchUsers } from '../services/api';

export default function UserSelect({ visible, onClose, onSelectUser, selectedUser }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchUsers();

      if (response.status === 200) {
        setUsers(response.data);
      } else {
        setError(response.data.message || 'No se pudieron cargar los usuarios.');
        console.error('UserSelect: API Error response:', response);
      }
    } catch (err) {
      console.error('UserSelect: Network or unexpected error:', err);
      setError('Error de conexión. Inténtelo de nuevo.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (visible) {
      loadUsers();
    }
  }, [visible, loadUsers]);

  const handleUserPress = (user) => {
    onSelectUser(user);
    onClose(); // Close the modal after selecting a user
    // Removed Alert.alert as per instruction.
    // The parent component (Login.jsx) can handle further feedback if needed.
  };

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

          {/* Conditional Rendering for Loading, Error, or User List */}
          {loading ? (
            <View className="flex-1 justify-center items-center">
              <ActivityIndicator size="large" color="#007bff" />
              <Text className="mt-4 text-lg text-gray-600">Cargando usuarios...</Text>
            </View>
          ) : error ? (
            <View className="flex-1 justify-center items-center p-4">
              <Text className="text-red-600 text-lg text-center mb-4">{error}</Text>
              <Button title="Reintentar" onPress={loadUsers} color="#007bff" />
            </View>
          ) : (
            <ScrollView className="flex-1 pb-4" showsVerticalScrollIndicator={false}>
              {users.length > 0 ? (
                users.map((user) => (
                  <TouchableOpacity
                    key={user.id}
                    onPress={() => handleUserPress(user)}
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
                        <Text className="text-sm text-gray-500">{user.role || user.email}</Text>
                      </View>
                      {selectedUser?.id === user.id && (
                        <View className="w-6 h-6 bg-green-500 rounded-full items-center justify-center">
                          <Text className="text-white text-xs">✓</Text>
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                ))
              ) : (
                <View className="flex-1 justify-center items-center p-4">
                  <Text className="text-lg text-gray-600 text-center mb-4">No se encontraron usuarios.</Text>
                  <Button title="Recargar Usuarios" onPress={loadUsers} color="#007bff" />
                </View>
              )}
            </ScrollView>
          )}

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
}
