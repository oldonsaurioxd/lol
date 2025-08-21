import { SafeAreaView, StatusBar, View, Dimensions } from "react-native"
import { colors } from "../../constants/colors"

export const SecondaryLayout = ({ children }) => {
  const { width, height } = Dimensions.get("window")
  const borderPadding = Math.min(width * 0.008, height * 0.01) // Border padding

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.brand.green, padding: borderPadding }}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand.green} />

      {/* Bigger white content box with shadow */}
      <View className="flex-1 bg-white rounded-2xl shadow-lg" />
    </SafeAreaView>
  )
}
