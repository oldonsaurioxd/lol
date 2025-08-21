import { View, Image, Dimensions } from "react-native"

export const Logo = ({ size = "medium", source }) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const getSizeStyles = () => {
    let baseSize
    let testing = 3.9
    switch (size) {
      case "small":
        baseSize = minDimension * 0.08 * testing
        break
      case "medium":
        baseSize = minDimension * 0.12 * testing
        break
      case "large":
        baseSize = minDimension * 0.16 * testing
        break
      default:
        baseSize = minDimension * 0.12 * testing
    }

    return { width: baseSize, height: baseSize/3 }
  }

  if (source) {
    return <Image source={source} style={getSizeStyles()} resizeMode="contain" />
  }

  // Fallback placeholder
  return <Image source="../assets/assets/logos/Black-Text.png" style={getSizeStyles()} resizeMode="contain" />
    {/*
    <View className="bg-green-100 rounded-2xl items-center justify-center" style={getSizeStyles()}>
       Placeholder for logo 
    </View>*/}
}
