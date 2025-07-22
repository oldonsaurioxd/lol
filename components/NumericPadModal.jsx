import { View, Text, TouchableOpacity, Modal } from "react-native"
import { X } from "lucide-react-native"

export const NumericPadModal = ({ visible, password, onClose, onPasswordChange, onComplete, loading }) => {
  const numbers = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["⌫", "0", "✓"],
  ]

  const handleNumberPress = (value) => {
    if (value === "⌫") {
      onPasswordChange(password.slice(0, -1))
    } else if (value === "✓") {
      if (password.length === 6) {
        onComplete()
      }
    } else if (password.length < 6) {
      onPasswordChange(password + value)
    }
  }

  return (
    <Modal visible={visible} transparent={true} animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 justify-end bg-black/50">
        <View className="bg-white rounded-t-3xl p-6">
          <View className="w-12 h-1 bg-gray-300 rounded-full self-center mb-6" />

          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-xl font-semibold">Ingrese su contraseña</Text>
            <TouchableOpacity onPress={onClose} className="p-2">
              <X size={24} color="#6b7280" />
            </TouchableOpacity>
          </View>

          {/* Password dots display */}
          <View className="flex-row justify-center mb-8">
            {[...Array(6)].map((_, index) => (
              <View
                key={index}
                className={`w-4 h-4 rounded-full mx-2 ${index < password.length ? "bg-green-500" : "bg-gray-300"}`}
              />
            ))}
          </View>

          {/* Number pad */}
          <View className="space-y-4 mb-6">
            {numbers.map((row, rowIndex) => (
              <View key={rowIndex} className="flex-row justify-center space-x-4">
                {row.map((number) => (
                  <TouchableOpacity
                    key={number}
                    onPress={() => handleNumberPress(number)}
                    disabled={loading}
                    className={`w-20 h-20 rounded-2xl items-center justify-center ${
                      number === "✓" ? (password.length === 6 ? "bg-green-500" : "bg-gray-300") : "bg-gray-100"
                    }`}
                  >
                    <Text
                      className={`text-2xl font-bold ${
                        number === "✓" ? (password.length === 6 ? "text-white" : "text-gray-400") : "text-gray-800"
                      }`}
                    >
                      {number}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>

          {loading && (
            <View className="items-center py-4">
              <Text className="text-lg text-gray-600">Verificando...</Text>
            </View>
          )}
        </View>
      </View>
    </Modal>
  )
}
