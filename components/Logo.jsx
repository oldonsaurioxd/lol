import { View, Image } from "react-native"

export const Logo = ({ size = "medium", source=1 }) => {
  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return { width: 300, height: 60 }
      case "medium":
        return { width: 300, height: 80 }
      case "large":
        return { width:300, height: 120 }
      default:
        return { width: 80, height: 80 }
    }
  }

  if (source) {
    return <Image source='../assets/assets/ailow.png' style={getSizeStyles()} resizeMode="contain" />
  }

  // Fallback placeholder
  return (
    <View className="bg-green-100 rounded-2xl items-center justify-center" style={getSizeStyles()}>
      {/* Placeholder for logo */}
    </View>
  )
}
