import { View, Text, TouchableOpacity, Modal, ScrollView } from "react-native"
import { User, X } from "lucide-react-native"

export const UserSelectModal = ({ visible, users, onClose, onUserSelect, loading }) => {
  return (
    <Modal visible={visible} transparent={true} animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 justify-end bg-black/50">
        <View className="bg-white rounded-t-3xl p-6 max-h-[80%]">
          <View className="w-12 h-1 bg-gray-300 rounded-full self-center mb-6" />

          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-2xl font-bold text-gray-800">Seleccionar Usuario</Text>
            <TouchableOpacity onPress={onClose} className="p-2">
              <X size={24} color="#6b7280" />
            </TouchableOpacity>
          </View>

          {loading ? (
            <View className="items-center py-12">
              <Text className="text-lg text-gray-600">Cargando usuarios...</Text>
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              <View className="space-y-3">
                {users.map((user) => (
                  <TouchableOpacity
                    key={user.id}
                    onPress={() => onUserSelect(user)}
                    className="bg-gray-50 p-4 rounded-2xl flex-row items-center"
                  >
                    <View className="w-12 h-12 bg-green-100 rounded-full items-center justify-center mr-4">
                      <User size={24} color="#22c55e" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-lg font-bold text-gray-800">{user.name}</Text>
                      <Text className="text-base text-gray-600">{user.role}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  )
}
