import { TouchableOpacity, Text, View, Dimensions } from "react-native"

export const MenuOptionItem = ({
  title,
  subtitle,
  icon: Icon,
  onPress,
  backgroundColor = "bg-white",
  iconColor = "#22c55e",
  iconBackgroundColor = "bg-green-100",
  counter = null,
  disabled = false,
}) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Responsive sizes
  const iconSize = minDimension * 0.035
  const iconContainerSize = minDimension * 0.07
  const titleFontSize = minDimension * 0.025
  const subtitleFontSize = minDimension * 0.018
  const counterFontSize = minDimension * 0.016
  const padding = minDimension * 0.02
  const marginBottom = minDimension * 0.015

  // Calculate height to fill parent container (90% of available height)
  const itemHeight = height * 0.4 // 25% of screen height for good proportion

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={`${backgroundColor} border-2 border-gray-200 rounded-2xl shadow-sm ${disabled ? "opacity-50" : ""}`}
      style={{
        padding,
        marginBottom,
        height: itemHeight, // Fixed height for consistent appearance
        justifyContent: "center", // Center content vertically
      }}
    >
      <View className="items-center justify-center flex-1">
        <View
          className={`${iconBackgroundColor} rounded-2xl items-center justify-center`}
          style={{
            width: iconContainerSize,
            height: iconContainerSize,
            marginBottom: marginBottom,
          }}
        >
          <Icon size={iconSize} color={iconColor} />
        </View>

        <Text
          className="font-bold text-gray-800 text-center"
          style={{
            fontSize: titleFontSize,
            marginBottom: marginBottom * 0.5,
          }}
        >
          {title}
        </Text>

        {subtitle && (
          <Text
            className="text-gray-600 text-center"
            style={{
              fontSize: subtitleFontSize,
              marginBottom: marginBottom * 0.5,
            }}
          >
            {subtitle}
          </Text>
        )}

        {counter !== null && (
          <View
            className="bg-red-500 rounded-full"
            style={{
              paddingHorizontal: padding * 0.4,
              paddingVertical: padding * 0.15,
              marginTop: marginBottom * 0.5,
            }}
          >
            <Text className="text-white font-bold" style={{ fontSize: counterFontSize }}>
              {counter}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  )
}
