import { TouchableOpacity, Text } from "react-native"
import { ArrowLeft } from "lucide-react-native"

export const BackButton = ({ onPress, title = "VOLVER", color = "#22c55e" }) => {
  return (
    <TouchableOpacity onPress={onPress} className="flex-row items-center">
      <ArrowLeft size={24} color={color} />
      <Text className="font-bold text-lg ml-3" style={{ color }}>
        {title}
      </Text>
    </TouchableOpacity>
  )
}
