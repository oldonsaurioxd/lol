import { TouchableOpacity, Text, View } from "react-native"
import { ClipboardList, Package } from "lucide-react-native"

export const OrderListItem = ({ order, onPress }) => {
  // Get first 3 products for preview
  const previewProducts = order.products.slice(0, 3)
  const remainingCount = Math.max(0, order.products.length - 3)

  return (
    <TouchableOpacity
      onPress={() => onPress(order)}
      className="bg-white border-2 border-gray-200 rounded-2xl p-6 mb-4 shadow-sm"
    >
      <View className="flex-row items-center">
        {/* Order ID */}
        <View className="w-20 mr-4">
          <Text className="text-sm text-gray-600 font-semibold mb-1">ID</Text>
          <Text className="text-lg font-bold text-gray-800">{order.id}</Text>
        </View>

        {/* Order Icon */}
        <View className="w-16 h-16 bg-blue-100 rounded-2xl items-center justify-center mr-6">
          <ClipboardList size={28} color="#3b82f6" />
        </View>

        {/* Order Title */}
        <View className="flex-1 mr-6">
          <Text className="text-sm text-gray-600 font-semibold mb-1">Orden</Text>
          <Text className="text-xl font-bold text-gray-800 leading-tight">{order.name}</Text>
        </View>

        {/* Total Products Count */}
        <View className="w-24 mr-6 items-center">
          <Text className="text-sm text-gray-600 font-semibold mb-1">Total</Text>
          <View className="flex-row items-center">
            <Package size={16} color="#22c55e" />
            <Text className="text-lg font-bold text-green-600 ml-1">{order.products.length}</Text>
          </View>
        </View>

        {/* First 3 Products Preview */}
        <View className="w-48">
          <Text className="text-sm text-gray-600 font-semibold mb-2">Productos</Text>
          <View className="space-y-1">
            {previewProducts.map((product, index) => (
              <View key={index} className="flex-row items-center">
                <View className="w-2 h-2 bg-blue-500 rounded-full mr-2" />
                <Text className="text-sm text-gray-700 flex-1" numberOfLines={1}>
                  {product.name}
                </Text>
                <Text className="text-xs text-gray-500 ml-2">
                  {product.quantity} {product.unit}
                </Text>
              </View>
            ))}

            {remainingCount > 0 && (
              <View className="flex-row items-center mt-1">
                <View className="w-2 h-2 bg-gray-400 rounded-full mr-2" />
                <Text className="text-sm text-gray-500 italic">+{remainingCount} más...</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
}
    