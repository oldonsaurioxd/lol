import { View, Text, Dimensions } from "react-native"
import { CheckCircle } from "lucide-react-native"

export const ProductListItem = ({ product, showProgress = true, showContainers = false }) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Reduced sizes for better fit
  const titleFontSize = minDimension * 0.025 // Reduced from 0.032
  const quantityFontSize = minDimension * 0.022 // Reduced from 0.028
  const statusFontSize = minDimension * 0.02 // Reduced from 0.025
  const containerFontSize = minDimension * 0.016 // Reduced from 0.02
  const containerLabelFontSize = minDimension * 0.015 // Reduced from 0.018
  const padding = minDimension * 0.025 // Reduced from 0.03
  const marginBottom = minDimension * 0.015 // Reduced from 0.02
  const iconSize = minDimension * 0.02 // Reduced from 0.025
  const progressHeight = minDimension * 0.015 // Reduced from 0.02

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 border-green-300"
      case "partial":
        return "bg-yellow-100 border-yellow-300"
      default:
        return "bg-gray-100 border-gray-300"
    }
  }

  const getProgressBarColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-500"
      case "partial":
        return "bg-yellow-500"
      default:
        return "bg-gray-300"
    }
  }

  const getProgressPercentage = (current, needed) => {
    return Math.min((current / needed) * 100, 100)
  }

  const getStatusText = (status) => {
    switch (status) {
      case "completed":
        return "Completado"
      case "partial":
        return "En progreso"
      default:
        return "Pendiente"
    }
  }

  const getStatusTextColor = (status) => {
    switch (status) {
      case "completed":
        return "text-green-600"
      case "partial":
        return "text-yellow-600"
      default:
        return "text-gray-500"
    }
  }

  return (
    <View
      className={`rounded-2xl border-2 ${getStatusColor(product.status)}`}
      style={{
        padding,
        marginBottom,
      }}
    >
      <View className="flex-row items-center justify-between" style={{ marginBottom: marginBottom * 0.75 }}>
        <View className="flex-1" style={{ marginRight: padding }}>
          <Text
            className="font-bold text-gray-800"
            style={{
              fontSize: titleFontSize,
              marginBottom: marginBottom * 0.5,
            }}
          >
            {product.name}
          </Text>

          {showContainers && product.scannedContainers && product.scannedContainers.length > 0 && (
            <View style={{ marginTop: marginBottom * 0.5 }}>
              <Text
                className="text-gray-600 font-semibold"
                style={{
                  fontSize: containerLabelFontSize,
                  marginBottom: marginBottom * 0.25,
                }}
              >
                Contenedores escaneados:
              </Text>
              {product.scannedContainers.map((container, index) => (
                <View
                  key={container.id}
                  className="flex-row items-center"
                  style={{ marginBottom: marginBottom * 0.25 }}
                >
                  <CheckCircle size={iconSize} color="#22c55e" />
                  <Text className="text-gray-700 ml-2" style={{ fontSize: containerFontSize }}>
                    {container.type} - {container.amount} {product.unit}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        <View className="items-end">
          <Text className="font-bold text-gray-800" style={{ fontSize: quantityFontSize }}>
            {product.current.toFixed(2)} de {product.needed.toFixed(2)}
            {product.unit}
          </Text>
          <Text className={`font-bold ${getStatusTextColor(product.status)}`} style={{ fontSize: statusFontSize }}>
            {getStatusText(product.status)}
          </Text>
        </View>
      </View>

      {showProgress && (
        <View className="w-full bg-gray-200 rounded-full" style={{ height: progressHeight }}>
          <View
            className={`rounded-full ${getProgressBarColor(product.status)}`}
            style={{
              width: `${getProgressPercentage(product.current, product.needed)}%`,
              height: progressHeight,
            }}
          />
        </View>
      )}
    </View>
  )
}
