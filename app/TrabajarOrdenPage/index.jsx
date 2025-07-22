"use client"

import { View, Text, ScrollView, TouchableOpacity } from "react-native"
import { ArrowLeft } from "lucide-react-native"
import { useRouter } from "expo-router"
import { SecondaryLayout } from "../../components/layout/SecondaryLayout"
import { OrderListItem } from "../../components/list-items/OrderListItem"
import { routes } from "../../constants/routes"
import { PageTitle } from "../../components/headers/PageTitle"

export default function TrabajarOrdenPage() {
  const router = useRouter()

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
    router.push(routes.SACAR_PRODUCTO)
  }

  const handleOrderSelect = (order) => {
    router.push({
      pathname: routes.ESCANEAR_PRODUCTOS,
      params: {
        orderId: order.id,
        orderName: order.name,
      },
    })
  }

  return (
    <SecondaryLayout>
      {/* Header with back button and title inside white box */}
      <View className="p-6 border-b border-gray-200">
        <View className="flex-row items-center mb-4">
          <TouchableOpacity onPress={handleGoBack} className="flex-row items-center">
            <ArrowLeft size={24} color="#22c55e" />
            <Text className="text-green-500 font-bold text-lg ml-3">VOLVER</Text>
          </TouchableOpacity>
        </View>
        <PageTitle title="TRABAJAR ORDEN DE APLICACIÓN" subtitle="Selecciona una orden para procesar" />
      </View>

      {/* Orders list with column headers */}
      <View className="flex-1">
        {/* Column Headers */}
        <View className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <View className="flex-row items-center">
            <View className="w-20 mr-4">
              <Text className="text-sm font-bold text-gray-700">ID</Text>
            </View>
            <View className="w-16 mr-6">
              <Text className="text-sm font-bold text-gray-700"></Text>
            </View>
            <View className="flex-1 mr-6">
              <Text className="text-sm font-bold text-gray-700">Orden</Text>
            </View>
            <View className="w-24 mr-6 items-center">
              <Text className="text-sm font-bold text-gray-700">Total</Text>
            </View>
            <View className="w-48">
              <Text className="text-sm font-bold text-gray-700">Productos</Text>
            </View>
          </View>
        </View>

        {/* Orders List */}
        <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
          {orders.map((order) => (
            <OrderListItem key={order.id} order={order} onPress={handleOrderSelect} />
          ))}
        </ScrollView>
      </View>
    </SecondaryLayout>
  )
}
