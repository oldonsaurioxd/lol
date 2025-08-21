import { TouchableOpacity, Text, Dimensions } from "react-native"
import { RotateCcw } from "lucide-react-native"

export const SyncButton = () => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const iconSize = minDimension * 0.025
  const fontSize = minDimension * 0.018

  const handleSync = () => {
    console.log("🔄 Synchronizing data...")
    // TODO: Implement sync functionality
  }

  return (
    <TouchableOpacity onPress={handleSync} className="flex-row items-center">
      <RotateCcw size={iconSize} color="white" />
      <Text className="text-white font-bold ml-2" style={{ fontSize }}>
        SINCRONIZAR
      </Text>
    </TouchableOpacity>
  )
}
