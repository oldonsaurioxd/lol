import { View, Text } from "react-native"

export const MainLayoutTitle = ({ title, subtitle }) => {
  return (
    <View className="items-center p-4">
      <Text className="text-2xl font-bold text-gray-800">{title}</Text>
      {subtitle && <Text className="text-base text-gray-600 mt-1 text-center">{subtitle}</Text>}
    </View>
  )
}
