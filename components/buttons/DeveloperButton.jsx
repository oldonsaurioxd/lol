import { TouchableOpacity, Text } from "react-native"

export const DeveloperButton = ({ title, onPress, disabled = false }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={`px-3 py-2 rounded-lg ${disabled ? "bg-gray-300" : "bg-orange-500"}`}
    >
      <Text className="text-white font-semibold text-xs text-center">{title}</Text>
    </TouchableOpacity>
  )
}
