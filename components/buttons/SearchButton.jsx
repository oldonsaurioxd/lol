"use client"

import { TouchableOpacity, Text, Dimensions } from "react-native"
import { Search } from "lucide-react-native"
import { useRouter } from "expo-router"
import { routes } from "../../constants/routes"

export const SearchButton = ({ onPress }) => {
  const router = useRouter()
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Calculate responsive sizes - Made bigger
  const iconSize = minDimension * 0.04 // Increased from 0.025
  const fontSize = minDimension * 0.025 // Increased from 0.018

  const handleSearch = () => {
    console.log("🔍 Navigating to product search...")
    if (onPress) {
      onPress()
    } else {
      router.push(routes.CONSULT_SCAN)
    }
  }

  return (
    <TouchableOpacity onPress={handleSearch} className="flex-row items-center py-2">
      <Search size={iconSize} color="white" />
      <Text className="text-white font-bold ml-2" style={{ fontSize }}>
        CONSULTAR PRODUCTO
      </Text>
    </TouchableOpacity>
  )
}
