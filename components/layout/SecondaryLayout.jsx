import { SafeAreaView, StatusBar, View } from "react-native"

export const SecondaryLayout = ({ children }) => {
  return (
    <SafeAreaView className="flex-1 bg-green-500" style={{ padding: 8 }}>
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />

      {/* Bigger white content box with shadow */}
      <View className="flex-1 bg-white rounded-2xl shadow-lg">{children}</View>
    </SafeAreaView>
  )
}
