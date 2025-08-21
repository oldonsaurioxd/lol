"use client"

import { TouchableOpacity, Text, Dimensions } from "react-native"
import { Power } from "lucide-react-native"
import { useRouter } from "expo-router"
import { routes } from "../../constants/routes"

export const PowerOffButton = () => {
  const router = useRouter()
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Calculate responsive sizes - Made bigger
  const iconSize = minDimension * 0.04 // Increased from 0.025
  const fontSize = minDimension * 0.025 // Increased from 0.018

  const handlePowerOff = () => {
    console.log("🔌 Navigating to power off screen...")
    router.push(routes.POWER_OFF)
  }

  return (
    <TouchableOpacity onPress={handlePowerOff} className="flex-row items-center py-2">
      <Power size={iconSize} color="white" />
      <Text className="text-white font-bold ml-2" style={{ fontSize }}>
        APAGAR
      </Text>
    </TouchableOpacity>
  )
}
