import { View, Text } from "react-native"
import { Warehouse, Building2, Home, Factory, User, UserCheck, Users, Crown } from "lucide-react-native"

export const SummaryListItem = ({ item }) => {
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
    <View className="bg-white border-2 border-gray-200 rounded-2xl p-4 shadow-sm mb-3">
      <View className="flex-row items-center">
        {/* Product Name */}
        <View className="flex-2 mr-4">
          <Text className="text-lg font-bold text-gray-800 leading-tight">{item.name}</Text>
        </View>

        {/* Quantity */}
        <View className="w-24 mr-4 items-center">
          <Text className="text-xl font-bold text-green-600">{item.quantity.toFixed(2)}</Text>
          <Text className="text-sm text-gray-600 font-semibold">{item.unit}</Text>
        </View>

        {/* Warehouse */}
        <View className="w-28 mr-4 items-center">
          <View
            className="w-10 h-10 rounded-xl items-center justify-center mb-1"
            style={{ backgroundColor: warehouseInfo.bgColor }}
          >
            <WarehouseIcon size={20} color={warehouseInfo.color} />
          </View>
          <Text className="text-sm font-bold text-gray-800 text-center leading-tight">
            {item.warehouse.replace("Bodega ", "")}
          </Text>
        </View>

        {/* Operator */}
        <View className="w-28 items-center">
          <View
            className="w-10 h-10 rounded-xl items-center justify-center mb-1"
            style={{ backgroundColor: operatorInfo.bgColor }}
          >
            <OperatorIcon size={20} color={operatorInfo.color} />
          </View>
          <Text className="text-sm font-bold text-gray-800 text-center leading-tight">
            {item.operator.split(" ")[0]}
          </Text>
        </View>
      </View>
    </View>
  )
}
