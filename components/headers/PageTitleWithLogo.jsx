import { View, Text, Dimensions } from "react-native"
import { Logo } from "../Logo"

export const PageTitleWithLogo = ({ title, logoSize = "medium" }) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Smaller sizes for better fit
  const titleFontSize = minDimension * 0.035 // Reduced from 0.045
  const verticalPadding = height * 0.015 // Reduced from 0.02
  const horizontalPadding = width * 0.025 // Reduced from 0.03
  const marginTop = height * 0.01 // Reduced from 0.015

  return (
    <View
      className="items-center border-b border-gray-200"
      style={{
        paddingVertical: verticalPadding,
        paddingHorizontal: horizontalPadding,
      }}
    >
      <Logo size={logoSize} />
      <Text
        className="font-bold text-gray-800 text-center"
        style={{
          fontSize: titleFontSize,
          marginTop: marginTop,
        }}
      >
        {title}
      </Text>
    </View>
  )
}
