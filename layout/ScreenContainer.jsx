import { SafeAreaView, StatusBar, View } from "react-native"

export const ScreenContainer = ({
  children,
  backgroundColor = "#22c55e",
  statusBarStyle = "light-content",
  padding = 8,
}) => {
  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor, padding }}>
      <StatusBar barStyle={statusBarStyle} backgroundColor={backgroundColor} />
      <View className="flex-1 bg-white rounded-2xl">{children}</View>
    </SafeAreaView>
  )
}
