import { TouchableOpacity, Text, View } from "react-native"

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
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={`${backgroundColor} border-2 items-center justify-center border-gray-200 rounded-2xl p-6 w-full h-full shadow-sm ${
        disabled ? "opacity-50" : ""
      }`}
    >
      <View className="items-center">
        <View className={`w-16 h-16 ${iconBackgroundColor} rounded-2xl items-center justify-center mb-4`}>
          <Icon size={32} color={iconColor} />
        </View>

        <Text className="text-xl font-bold text-gray-800 text-center mb-2">{title}</Text>

        {subtitle && <Text className="text-base text-gray-600 text-center">{subtitle}</Text>}

        {counter !== null && (
          <View className="bg-red-500 px-3 py-1 rounded-full mt-2">
            <Text className="text-white font-bold text-sm">{counter}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  )
}
