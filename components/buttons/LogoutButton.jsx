"use client"

import { TouchableOpacity, Text, Dimensions } from "react-native"
import { LogOut } from "lucide-react-native"
import { useRouter } from "expo-router"
import { useAuthStore } from "../../presentation/auth/context/useAuthStore"
import { routes } from "../../constants/routes"

export const LogoutButton = () => {
  const router = useRouter()
  const { logout } = useAuthStore()
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Calculate responsive sizes - Made bigger
  const iconSize = minDimension * 0.04 // Increased from 0.025
  const fontSize = minDimension * 0.025 // Increased from 0.018

  const handleLogout = () => {
    console.log("🚪 Logging out user...")
    logout()
    router.push(routes.LOGIN)
  }

  return (
    <TouchableOpacity onPress={handleLogout} className="flex-row items-center py-2">
      <LogOut size={iconSize} color="white" />
      <Text className="text-white font-bold ml-2" style={{ fontSize }}>
        CERRAR SESIÓN
      </Text>
    </TouchableOpacity>
  )
}
