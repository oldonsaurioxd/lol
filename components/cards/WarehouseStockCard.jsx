import { View, Text, Dimensions } from "react-native"
import { Warehouse, Building2, Home, Factory } from "lucide-react-native"
import { formatNumber } from "../../utils/formatNumber"
import { formatDate } from "../../utils/formatDate"

export const WarehouseStockCard = ({ warehouse }) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const titleFontSize = minDimension * 0.028 // 2.8% of smallest dimension
  const stockFontSize = minDimension * 0.035 // 3.5% of smallest dimension
  const dateFontSize = minDimension * 0.02 // 2% of smallest dimension
  const padding = minDimension * 0.02 // 2% of smallest dimension
  const marginBottom = minDimension * 0.015 // 1.5% of smallest dimension
  const iconSize = minDimension * 0.035 // 3.5% of smallest dimension
  const iconContainerSize = minDimension * 0.075 // 7.5% of smallest dimension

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
    <View
      className="bg-white border-2 border-gray-200 rounded-2xl shadow-sm"
      style={{
        padding,
        marginBottom,
      }}
    >
      <View className="flex-row items-center">
        {/* Warehouse Icon */}
        <View
          className="rounded-2xl items-center justify-center"
          style={{
            backgroundColor: config.bgColor,
            width: iconContainerSize,
            height: iconContainerSize,
            marginRight: padding,
          }}
        >
          <WarehouseIcon size={iconSize} color={config.color} />
        </View>

        {/* Warehouse Info */}
        <View className="flex-1">
          <Text className="font-bold text-gray-800" style={{ fontSize: titleFontSize }}>
            {warehouse.warehouseName}
          </Text>
          <Text
            className="font-bold text-green-600"
            style={{
              fontSize: stockFontSize,
              marginTop: marginBottom * 0.25,
            }}
          >
            {formatNumber(warehouse.stock)} {warehouse.unit}
          </Text>
          {warehouse.lastMovement && (
            <Text
              className="text-gray-500"
              style={{
                fontSize: dateFontSize,
                marginTop: marginBottom * 0.25,
              }}
            >
              Último movimiento: {formatDate(warehouse.lastMovement)}
            </Text>
          )}
        </View>
      </View>
    </View>
  )
}
