import { View, Text, Dimensions } from "react-native"
import { Warehouse, Building2, Home, Factory, User, UserCheck, Users, Crown } from "lucide-react-native"

export const SummaryListItem = ({ item }) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Much smaller sizes to fit 1.5+ cards on small devices
  const titleFontSize = minDimension * 0.022 // Reduced from 0.028
  const quantityFontSize = minDimension * 0.025 // Reduced from 0.032
  const unitFontSize = minDimension * 0.016 // Reduced from 0.02
  const labelFontSize = minDimension * 0.014 // Reduced from 0.018
  const padding = minDimension * 0.015 // Reduced from 0.02
  const marginBottom = minDimension * 0.01 // Reduced from 0.015
  const iconSize = minDimension * 0.025 // Reduced from 0.03
  const iconContainerSize = minDimension * 0.045 // Reduced from 0.06

  // Warehouse configurations with distinct icons
  const warehouseConfig = {
    "Bodega AQ": { icon: Warehouse, color: "#3b82f6", bgColor: "#dbeafe" },
    "Bodega Norte": { icon: Building2, color: "#10b981", bgColor: "#d1fae5" },
    "Bodega Sur": { icon: Home, color: "#f59e0b", bgColor: "#fef3c7" },
    "Bodega Central": { icon: Factory, color: "#8b5cf6", bgColor: "#ede9fe" },
  }

  // Operator configurations with distinct icons
  const operatorConfig = {
    "Juan Pérez": { icon: User, color: "#ef4444", bgColor: "#fee2e2" },
    "María García": { icon: UserCheck, color: "#06b6d4", bgColor: "#cffafe" },
    "Carlos López": { icon: Users, color: "#84cc16", bgColor: "#ecfccb" },
    "Ana Martínez": { icon: Crown, color: "#f97316", bgColor: "#fed7aa" },
  }

  const getWarehouseConfig = (warehouse) => {
    return warehouseConfig[warehouse] || warehouseConfig["Bodega AQ"]
  }

  const getOperatorConfig = (operator) => {
    return operatorConfig[operator] || operatorConfig["Juan Pérez"]
  }

  const warehouseInfo = getWarehouseConfig(item.warehouse)
  const operatorInfo = getOperatorConfig(item.operator)
  const WarehouseIcon = warehouseInfo.icon
  const OperatorIcon = operatorInfo.icon

  return (
    <View
      className="bg-white border-2 border-gray-200 rounded-2xl shadow-sm"
      style={{
        padding,
        marginBottom,
      }}
    >
      <View className="flex-row items-center">
        {/* Product Name */}
        <View className="flex-2" style={{ marginRight: padding }}>
          <Text className="font-bold text-gray-800 leading-tight" style={{ fontSize: titleFontSize }}>
            {item.name}
          </Text>
        </View>

        {/* Quantity */}
        <View className="items-center" style={{ width: width * 0.13, marginRight: padding }}>
          <Text className="font-bold text-green-600" style={{ fontSize: quantityFontSize }}>
            {item.quantity.toFixed(2)}
          </Text>
          <Text className="text-gray-600 font-semibold" style={{ fontSize: unitFontSize }}>
            {item.unit}
          </Text>
        </View>

        {/* Warehouse */}
        <View className="items-center" style={{ width: width * 0.16, marginRight: padding }}>
          <View
            className="rounded-xl items-center justify-center"
            style={{
              backgroundColor: warehouseInfo.bgColor,
              width: iconContainerSize,
              height: iconContainerSize,
              marginBottom: marginBottom * 0.5,
            }}
          >
            <WarehouseIcon size={iconSize} color={warehouseInfo.color} />
          </View>
          <Text className="font-bold text-gray-800 text-center leading-tight" style={{ fontSize: labelFontSize }}>
            {item.warehouse.replace("Bodega ", "")}
          </Text>
        </View>

        {/* Operator */}
        <View className="items-center" style={{ width: width * 0.16 }}>
          <View
            className="rounded-xl items-center justify-center"
            style={{
              backgroundColor: operatorInfo.bgColor,
              width: iconContainerSize,
              height: iconContainerSize,
              marginBottom: marginBottom * 0.5,
            }}
          >
            <OperatorIcon size={iconSize} color={operatorInfo.color} />
          </View>
          <Text className="font-bold text-gray-800 text-center leading-tight" style={{ fontSize: labelFontSize }}>
            {item.operator.split(" ")[0]}
          </Text>
        </View>
      </View>
    </View>
  )
}
