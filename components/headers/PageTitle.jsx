import { View, Text, Dimensions } from "react-native"

export const PageTitle = ({ title, subtitle }) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Smaller title sizes for better fit on small devices
  const titleFontSize = minDimension * 0.035 // Reduced from 0.045
  const subtitleFontSize = minDimension * 0.022 // Reduced from 0.028
  const marginTop = height * 0.008 // Reduced from 0.01

  return (
    <View className="items-center">
      <Text className="font-bold text-gray-800" style={{ fontSize: titleFontSize }}>
        {title}
      </Text>
      {subtitle && (
        <Text
          className="text-gray-600 text-center"
          style={{
            fontSize: subtitleFontSize,
            marginTop: marginTop,
          }}
        >
          {subtitle}
        </Text>
      )}
    </View>
  )
}
