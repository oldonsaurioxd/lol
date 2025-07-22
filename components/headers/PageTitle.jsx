import { View, Text } from "react-native"

export const PageTitle = ({ title, subtitle }) => {
  return (
    <View className="items-center">
      <Text className="text-3xl font-bold text-gray-800">{title}</Text>
      {subtitle && <Text className="text-lg text-gray-600 mt-2 text-center">{subtitle}</Text>}
    </View>
  )
}
