import { TouchableOpacity, Text, View } from "react-native"
import { User } from "lucide-react-native"

export const UserListItem = ({ user, onPress, showRole = true }) => {
  return (
    <TouchableOpacity onPress={() => onPress(user)} className="bg-gray-50 p-4 rounded-2xl flex-row items-center mb-3">
      <View className="w-12 h-12 bg-green-100 rounded-full items-center justify-center mr-4">
        <User size={24} color="#22c55e" />
      </View>
      <View className="flex-1">
        <Text className="text-lg font-bold text-gray-800">{user.name}</Text>
        {showRole && <Text className="text-base text-gray-600">{user.role}</Text>}
      </View>
    </TouchableOpacity>
  )
}
