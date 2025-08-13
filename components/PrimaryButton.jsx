import { TouchableOpacity, Text, View, Dimensions } from "react-native"

export const PrimaryButton = ({
  title,
  onPress,
  disabled = false,
  variant = "primary",
  size = "medium",
  icon: Icon,
  iconSize,
  fullWidth = false,
  loading = false,
}) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return disabled ? "bg-gray-300" : "bg-green-500"
      case "secondary":
        return disabled ? "bg-gray-300" : "bg-blue-500"
      case "danger":
        return disabled ? "bg-gray-300" : "bg-red-500"
      case "gray":
        return disabled ? "bg-gray-300" : "bg-gray-500"
      default:
        return "bg-green-500"
    }
  }

  // Calculate responsive padding based on size
  const getPadding = () => {
    let basePadding
    switch (size) {
      case "small":
        basePadding = minDimension * 0.015 // 1.5% of smallest dimension
        break
      case "medium":
        basePadding = minDimension * 0.02 // 2% of smallest dimension
        break
      case "large":
        basePadding = minDimension * 0.025 // 2.5% of smallest dimension
        break
      default:
        basePadding = minDimension * 0.02
    }
    return basePadding
  }

  // Calculate responsive font size
  const getFontSize = () => {
    switch (size) {
      case "small":
        return minDimension * 0.022 // 2.2% of smallest dimension
      case "medium":
        return minDimension * 0.028 // 2.8% of smallest dimension
      case "large":
        return minDimension * 0.035 // 3.5% of smallest dimension
      default:
        return minDimension * 0.028
    }
  }

  // Calculate responsive icon size
  const getIconSize = () => {
    if (iconSize) return iconSize

    switch (size) {
      case "small":
        return minDimension * 0.03 // 3% of smallest dimension
      case "medium":
        return minDimension * 0.04 // 4% of smallest dimension
      case "large":
        return minDimension * 0.05 // 5% of smallest dimension
      default:
        return minDimension * 0.04
    }
  }

  const padding = getPadding()
  const fontSize = getFontSize()
  const calculatedIconSize = getIconSize()

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={`
        ${getVariantStyles()}
        rounded-2xl
        flex-row
        items-center
        justify-center
        ${fullWidth ? "w-full" : ""}
      `}
      style={{
        paddingVertical: padding,
        paddingHorizontal: padding * 1.5,
      }}
    >
      {Icon && !loading && <Icon size={calculatedIconSize} color="white" />}
      {loading && (
        <View
          className="border-2 border-white border-t-transparent rounded-full animate-spin mr-2"
          style={{
            width: calculatedIconSize,
            height: calculatedIconSize,
          }}
        />
      )}
      <Text className={`text-white font-bold ${Icon || loading ? "ml-2" : ""}`} style={{ fontSize }}>
        {loading ? "Cargando..." : title}
      </Text>
    </TouchableOpacity>
  )
}
