"use client"

import { View, Text, ScrollView, TouchableOpacity, Dimensions } from "react-native"
import { ArrowLeft } from "lucide-react-native"
import { useRouter } from "expo-router"
import { SecondaryLayout } from "../../../components/layout/SecondaryLayout"
import { OrderListItem } from "../../../components/list-items/OrderListItem"
import { routes } from "../../../constants/routes"
import { PageTitle } from "../../../components/headers/PageTitle"

export default function TakeOutOrdersPage() {
  const router = useRouter()
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Reduced padding for better fit
  const padding = minDimension * 0.025 // Reduced from 0.03
  const headerFontSize = minDimension * 0.02 // Reduced from 0.025
  const marginBottom = minDimension * 0.015 // Reduced from 0.02

  // Enhanced mock orders data with product details
  const orders = [
    {
      id: "ORD-001",
      name: "Riego Paltos",
      products: [
        { name: "Fertilizante NPK 20-20-20", quantity: 6.0, unit: "KG" },
        { name: "Sulfato de Potasio", quantity: 0.43, unit: "L" },
        { name: "Urea Granulada", quantity: 2.5, unit: "KG" },
        { name: "Micronutrientes Líquidos", quantity: 1.2, unit: "L" },
        { name: "Quelato de Hierro", quantity: 0.8, unit: "KG" },
      ],
    },
    {
      id: "ORD-002",
      name: "Fertilización Viñas",
      products: [
        { name: "Fertilizante NPK 15-15-15", quantity: 8.5, unit: "KG" },
        { name: "Sulfato de Magnesio", quantity: 1.2, unit: "KG" },
        { name: "Ácido Húmico", quantity: 0.5, unit: "L" },
      ],
    },
    {
      id: "ORD-003",
      name: "Tratamiento Cítricos",
      products: [
        { name: "Fertilizante Foliar", quantity: 2.0, unit: "L" },
        { name: "Quelato de Zinc", quantity: 0.3, unit: "KG" },
        { name: "Sulfato de Cobre", quantity: 1.5, unit: "KG" },
        { name: "Aceite Mineral", quantity: 3.0, unit: "L" },
        { name: "Surfactante", quantity: 0.2, unit: "L" },
        { name: "Regulador de pH", quantity: 0.8, unit: "L" },
        { name: "Antioxidante", quantity: 0.4, unit: "KG" },
      ],
    },
    {
      id: "ORD-004",
      name: "Nutrición Hortalizas",
      products: [
        { name: "Fertilizante 20-10-20", quantity: 4.2, unit: "KG" },
        { name: "Calcio Líquido", quantity: 1.8, unit: "L" },
      ],
    },
  ]

  const handleGoBack = () => {
    router.push(routes.TAKE_OUT_MENU)
  }

  const handleOrderSelect = (order) => {
    router.push({
      pathname: routes.TAKE_OUT_PROCESS_ORDER,
      params: {
        orderId: order.id,
        orderName: order.name,
      },
    })
  }

  return (
    <SecondaryLayout>
      {/* Header with back button and title inside white box */}
      <View className="border-b border-gray-200" style={{ padding }}>
        <View className="flex-row items-center" style={{ marginBottom }}>
          <TouchableOpacity onPress={handleGoBack} className="flex-row items-center">
            <ArrowLeft size={minDimension * 0.03} color="#22c55e" />
            <Text className="text-green-500 font-bold ml-3" style={{ fontSize: minDimension * 0.025 }}>
              VOLVER
            </Text>
          </TouchableOpacity>
        </View>
        <PageTitle title="TRABAJAR ORDEN DE APLICACIÓN" subtitle="Selecciona una orden para procesar" />
      </View>

      {/* Orders list with column headers */}
      <View className="flex-1">
        {/* Column Headers */}
        <View
          className="bg-gray-50 border-b border-gray-200"
          style={{ paddingHorizontal: padding, paddingVertical: padding * 0.6 }}
        >
          <View className="flex-row items-center">
            <View style={{ width: width * 0.1, marginRight: padding }}>
              <Text className="font-bold text-gray-700" style={{ fontSize: headerFontSize }}>
                ID
              </Text>
            </View>
            <View style={{ width: width * 0.06, marginRight: padding }}>
              <Text className="font-bold text-gray-700" style={{ fontSize: headerFontSize }}></Text>
            </View>
            <View className="flex-1" style={{ marginRight: padding }}>
              <Text className="font-bold text-gray-700" style={{ fontSize: headerFontSize }}>
                Orden
              </Text>
            </View>
            <View className="items-center" style={{ width: width * 0.12, marginRight: padding }}>
              <Text className="font-bold text-gray-700" style={{ fontSize: headerFontSize }}>
                Total
              </Text>
            </View>
            <View style={{ width: width * 0.28 }}>
              <Text className="font-bold text-gray-700" style={{ fontSize: headerFontSize }}>
                Productos
              </Text>
            </View>
          </View>
        </View>

        {/* Orders List */}
        <ScrollView className="flex-1" style={{ padding: padding * 0.6 }} showsVerticalScrollIndicator={false}>
          {orders.map((order) => (
            <OrderListItem key={order.id} order={order} onPress={handleOrderSelect} />
          ))}
        </ScrollView>
      </View>
    </SecondaryLayout>
  )
}
