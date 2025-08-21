"use client"

import { TouchableOpacity, Text, Dimensions } from "react-native"
import { ArrowLeft } from "lucide-react-native"

export const BackButton = ({ onPress }) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Calculate responsive sizes - Made bigger
  const iconSize = minDimension * 0.04 // Increased from 0.025
  const fontSize = minDimension * 0.025 // Increased from 0.018

  return (
    <TouchableOpacity onPress={onPress} className="flex-row items-center py-2">
      <ArrowLeft size={iconSize} color="white" />
      <Text className="text-white font-bold ml-2" style={{ fontSize }}>
        VOLVER
      </Text>
    </TouchableOpacity>
  )
}
