import { View, Text } from "react-native"
import { CheckCircle } from "lucide-react-native"

export const ProductListItem = ({ product, showProgress = true, showContainers = false }) => {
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
    <View className={`p-6 rounded-2xl border-2 mb-4 ${getStatusColor(product.status)}`}>
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-1 mr-6">
          <Text className="text-xl font-bold text-gray-800 mb-2">{product.name}</Text>

          {showContainers && product.scannedContainers && product.scannedContainers.length > 0 && (
            <View className="mt-2">
              <Text className="text-sm text-gray-600 font-semibold mb-1">Contenedores escaneados:</Text>
              {product.scannedContainers.map((container, index) => (
                <View key={container.id} className="flex-row items-center mb-1">
                  <CheckCircle size={16} color="#22c55e" />
                  <Text className="text-sm text-gray-700 ml-2">
                    {container.type} - {container.amount} {product.unit}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        <View className="items-end">
          <Text className="text-2xl font-bold text-gray-800">
            {product.current.toFixed(2)} de {product.needed.toFixed(2)}
            {product.unit}
          </Text>
          <Text className={`text-lg font-bold ${getStatusTextColor(product.status)}`}>
            {getStatusText(product.status)}
          </Text>
        </View>
      </View>

      {showProgress && (
        <View className="w-full bg-gray-200 rounded-full h-4">
          <View
            className={`h-4 rounded-full ${getProgressBarColor(product.status)}`}
            style={{ width: `${getProgressPercentage(product.current, product.needed)}%` }}
          />
        </View>
      )}
    </View>
  )
}
