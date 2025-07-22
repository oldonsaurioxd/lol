import { View, Text, TouchableOpacity, Modal } from "react-native"
import { AlertTriangle } from "lucide-react-native"

export const ConfirmationModal = ({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
}) => {
  return (
    <Modal visible={visible} transparent={true} animationType="fade" onRequestClose={onCancel}>
      <View className="flex-1 justify-center items-center bg-black/50">
        <View className="bg-white rounded-3xl p-8 mx-8 max-w-md">
          <View className="items-center mb-6">
            <View className="w-16 h-16 bg-yellow-100 rounded-full items-center justify-center mb-4">
              <AlertTriangle size={32} color="#f59e0b" />
            </View>
            <Text className="text-2xl font-bold text-gray-800 mb-2 text-center">{title}</Text>
          </View>

          <View className="bg-gray-50 p-4 rounded-xl mb-6">
            <Text className="text-lg text-gray-700 text-center">{message}</Text>
          </View>

          <View className="flex-row space-x-4">
            <TouchableOpacity onPress={onCancel} className="flex-1 bg-gray-500 p-4 rounded-2xl">
              <Text className="text-white font-bold text-lg text-center">{cancelText}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onConfirm} className="flex-1 bg-red-500 p-4 rounded-2xl">
              <Text className="text-white font-bold text-lg text-center">{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}
