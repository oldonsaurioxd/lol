import { View, Text } from "react-native"
import { Logo } from "../Logo"

export const PageTitleWithLogo = ({ title, logoSize = "medium" }) => {
  return (
    <View className="items-center p-6 border-b border-gray-200">
      <Logo size={logoSize} />
      <Text className="text-3xl font-bold text-gray-800 mt-4 text-center">{title}</Text>
    </View>
  )
}
