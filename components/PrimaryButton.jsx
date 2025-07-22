import { TouchableOpacity, Text, View } from "react-native"

export const PrimaryButton = ({
  title,
  onPress,
  disabled = false,
  variant = "primary",
  size = "medium",
  icon: Icon,
  iconSize = 24,
  fullWidth = false,
  loading = false,
}) => {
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

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return "p-3"
      case "medium":
        return "p-4"
      case "large":
        return "p-5"
      default:
        return "p-4"
    }
  }

  const getTextSize = () => {
    switch (size) {
      case "small":
        return "text-base"
      case "medium":
        return "text-lg"
      case "large":
        return "text-xl"
      default:
        return "text-lg"
    }
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={`
        ${getVariantStyles()}
        ${getSizeStyles()}
        rounded-2xl
        flex-row
        items-center
        justify-center
        ${fullWidth ? "w-full" : ""}
      `}
    >
      {Icon && !loading && <Icon size={iconSize} color="white" />}
      {loading && (
        <View className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
      )}
      <Text className={`text-white font-bold ${getTextSize()} ${Icon || loading ? "ml-2" : ""}`}>
        {loading ? "Cargando..." : title}
      </Text>
    </TouchableOpacity>
  )
}
