"use client"

import { View, Text, Dimensions } from "react-native"
import { Power, X } from "lucide-react-native"
import { useRouter } from "expo-router"
import { useEffect } from "react"
import { PrimaryButton } from "../../../components/PrimaryButton"
import { useAuthStore } from "../../../presentation/auth/context/useAuthStore"
import { routes } from "../../../constants/routes"

export default function PowerOffPage() {
  const router = useRouter()
  const { logout, isAuthenticated } = useAuthStore()
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Clear all data when component mounts
  useEffect(() => {
    console.log("🔌 Power off screen - clearing all data")
    if (isAuthenticated) {
      logout()
    }
    // Clear any other stored data here if needed
    // AsyncStorage.clear() // Uncomment if you want to clear all stored data
  }, [logout, isAuthenticated])

  const handleCancel = () => {
    console.log("❌ Power off cancelled")
    router.push(routes.LOGIN)
  }

  // Calculate responsive sizes
  const iconSize = minDimension * 0.15 // 15% of smallest dimension
  const titleFontSize = minDimension * 0.045 // 4.5% of smallest dimension
  const subtitleFontSize = minDimension * 0.028 // 2.8% of smallest dimension
  const contentPadding = width * 0.08 // 8% of screen width
  const buttonWidth = width * 0.6 // 60% of screen width

  return (
    <View className="flex-1 bg-black items-center justify-center" style={{ padding: contentPadding }}>
      {/* Close button in top right */}
      <View className="absolute top-12 right-6 z-10">
        <PrimaryButton
          title=""
          onPress={handleCancel}
          variant="gray"
          size="small"
          icon={X}
          iconSize={minDimension * 0.04}
        />
      </View>

      {/* Main content */}
      <View className="items-center justify-center flex-1">
        {/* Power icon */}
        <View className="mb-8">
          <Power size={iconSize} color="white" strokeWidth={1.5} />
        </View>

        {/* Title */}
        <Text className="text-white font-bold text-center mb-4" style={{ fontSize: titleFontSize }}>
          Apagar Dispositivo
        </Text>

        {/* Instructions */}
        <Text
          className="text-gray-300 text-center mb-8 leading-relaxed"
          style={{
            fontSize: subtitleFontSize,
            lineHeight: subtitleFontSize * 1.5,
            maxWidth: width * 0.8,
          }}
        >
          Para apagar el dispositivo, presiona y mantén presionado el botón de encendido de tu dispositivo
        </Text>

        {/* Cancel button */}
        <View style={{ width: buttonWidth }}>
          <PrimaryButton title="Cancelar" onPress={handleCancel} variant="secondary" size="large" fullWidth />
        </View>
      </View>

      {/* Bottom text */}
      <View className="absolute bottom-8 left-0 right-0">
        <Text className="text-gray-500 text-center" style={{ fontSize: minDimension * 0.022 }}>
          Sesión cerrada automáticamente
        </Text>
      </View>
    </View>
  )
}
