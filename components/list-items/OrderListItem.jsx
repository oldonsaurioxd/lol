import { TouchableOpacity, Text, View, Dimensions } from "react-native"
import { ClipboardList, Package } from "lucide-react-native"

export const OrderListItem = ({ order, onPress }) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Reduced sizes for better fit
  const titleFontSize = minDimension * 0.025 // Reduced from 0.032
  const labelFontSize = minDimension * 0.016 // Reduced from 0.02
  const idFontSize = minDimension * 0.022 // Reduced from 0.028
  const countFontSize = minDimension * 0.022 // Reduced from 0.028
  const productFontSize = minDimension * 0.015 // Reduced from 0.018
  const quantityFontSize = minDimension * 0.013 // Reduced from 0.016
  const padding = minDimension * 0.02 // Reduced from 0.03
  const marginBottom = minDimension * 0.015 // Reduced from 0.02
  const iconSize = minDimension * 0.035 // Reduced from 0.045
  const smallIconSize = minDimension * 0.02 // Reduced from 0.025
  const iconContainerSize = minDimension * 0.06 // Reduced from 0.08

  // Get first 3 products for preview
  const previewProducts = order.products.slice(0, 3)
  const remainingCount = Math.max(0, order.products.length - 3)

  return (
    <TouchableOpacity
      onPress={() => onPress(order)}
      className="bg-white border-2 border-gray-200 rounded-2xl shadow-sm"
      style={{
        padding,
        marginBottom,
      }}
    >
      <View className="flex-row items-center">
        {/* Order ID */}
        <View style={{ width: width * 0.1, marginRight: padding }}>
          <Text
            className="text-gray-600 font-semibold"
            style={{ fontSize: labelFontSize, marginBottom: marginBottom * 0.25 }}
          >
            ID
          </Text>
          <Text className="font-bold text-gray-800" style={{ fontSize: idFontSize }}>
            {order.id}
          </Text>
        </View>

        {/* Order Icon */}
        <View
          className="bg-blue-100 rounded-2xl items-center justify-center"
          style={{
            width: iconContainerSize,
            height: iconContainerSize,
            marginRight: padding,
          }}
        >
          <ClipboardList size={iconSize} color="#3b82f6" />
        </View>

        {/* Order Title */}
        <View className="flex-1" style={{ marginRight: padding }}>
          <Text
            className="text-gray-600 font-semibold"
            style={{ fontSize: labelFontSize, marginBottom: marginBottom * 0.25 }}
          >
            Orden
          </Text>
          <Text className="font-bold text-gray-800 leading-tight" style={{ fontSize: titleFontSize }}>
            {order.name}
          </Text>
        </View>

        {/* Total Products Count */}
        <View className="items-center" style={{ width: width * 0.12, marginRight: padding }}>
          <Text
            className="text-gray-600 font-semibold"
            style={{ fontSize: labelFontSize, marginBottom: marginBottom * 0.25 }}
          >
            Total
          </Text>
          <View className="flex-row items-center">
            <Package size={smallIconSize} color="#22c55e" />
            <Text className="font-bold text-green-600 ml-1" style={{ fontSize: countFontSize }}>
              {order.products.length}
            </Text>
          </View>
        </View>

        {/* First 3 Products Preview */}
        <View style={{ width: width * 0.28 }}>
          <Text
            className="text-gray-600 font-semibold"
            style={{ fontSize: labelFontSize, marginBottom: marginBottom * 0.5 }}
          >
            Productos
          </Text>
          <View style={{ gap: marginBottom * 0.2 }}>
            {previewProducts.map((product, index) => (
              <View key={index} className="flex-row items-center">
                <View
                  className="bg-blue-500 rounded-full"
                  style={{
                    width: marginBottom * 0.4,
                    height: marginBottom * 0.4,
                    marginRight: marginBottom * 0.4,
                  }}
                />
                <Text className="text-gray-700 flex-1" numberOfLines={1} style={{ fontSize: productFontSize }}>
                  {product.name}
                </Text>
                <Text className="text-gray-500 ml-2" style={{ fontSize: quantityFontSize }}>
                  {product.quantity} {product.unit}
                </Text>
              </View>
            ))}

            {remainingCount > 0 && (
              <View className="flex-row items-center" style={{ marginTop: marginBottom * 0.2 }}>
                <View
                  className="bg-gray-400 rounded-full"
                  style={{
                    width: marginBottom * 0.4,
                    height: marginBottom * 0.4,
                    marginRight: marginBottom * 0.4,
                  }}
                />
                <Text className="text-gray-500 italic" style={{ fontSize: productFontSize }}>
                  +{remainingCount} más...
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
}
