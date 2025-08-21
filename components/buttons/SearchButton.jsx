"use client"

import { TouchableOpacity, Text, Dimensions } from "react-native"
import { Search } from "lucide-react-native"
import { useRouter } from "expo-router"
import { routes } from "../../constants/routes"

export const SearchButton = () => {
  const router = useRouter()
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const iconSize = minDimension * 0.025
  const fontSize = minDimension * 0.018

  const handleSearch = () => {
    console.log("🔍 Navigating to product search...")
    router.push(routes.CONSULT_SCAN)
  }

  return (
    <TouchableOpacity onPress={handleSearch} className="flex-row items-center">
      <Search size={iconSize} color="white" />
      <Text className="text-white font-bold ml-2" style={{ fontSize }}>
        CONSULTAR PRODUCTO
      </Text>
    </TouchableOpacity>
  )
}
