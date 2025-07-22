import { View, Text } from "react-native"
import { Warehouse, Building2, Home, Factory } from "lucide-react-native"
import { formatNumber } from "../../utils/formatNumber"
import { formatDate } from "../../utils/formatDate"

export const WarehouseStockCard = ({ warehouse }) => {
  // Warehouse configurations with distinct icons
  const warehouseConfig = {
    "Bodega AQ": { icon: Warehouse, color: "#3b82f6", bgColor: "#dbeafe" },
    "Bodega Norte": { icon: Building2, color: "#10b981", bgColor: "#d1fae5" },
    "Bodega Sur": { icon: Home, color: "#f59e0b", bgColor: "#fef3c7" },
    "Bodega Central": { icon: Factory, color: "#8b5cf6", bgColor: "#ede9fe" },
  }

  const config = warehouseConfig[warehouse.warehouseName] || warehouseConfig["Bodega AQ"]
  const WarehouseIcon = config.icon

  return (
    <View className="bg-white border-2 border-gray-200 rounded-2xl p-4 mb-3 shadow-sm">
      <View className="flex-row items-center">
        {/* Warehouse Icon */}
        <View
          className="w-12 h-12 rounded-2xl items-center justify-center mr-4"
          style={{ backgroundColor: config.bgColor }}
        >
          <WarehouseIcon size={24} color={config.color} />
        </View>

        {/* Warehouse Info */}
        <View className="flex-1">
          <Text className="text-lg font-bold text-gray-800">{warehouse.warehouseName}</Text>
          <Text className="text-2xl font-bold text-green-600 mt-1">
            {formatNumber(warehouse.stock)} {warehouse.unit}
          </Text>
          {warehouse.lastMovement && (
            <Text className="text-sm text-gray-500 mt-1">Último movimiento: {formatDate(warehouse.lastMovement)}</Text>
          )}
        </View>
      </View>
    </View>
  )
}
