"use client"

import { useState, useEffect } from "react"
import { View, Text, ScrollView, TouchableOpacity } from "react-native"
import { Send, ArrowLeft } from "lucide-react-native"
import { useRouter, useLocalSearchParams } from "expo-router"
import { SecondaryLayout } from "../../components/layout/SecondaryLayout"
import { PageTitle } from "../../components/headers/PageTitle"
import { SummaryListItem } from "../../components/list-items/SummaryListItem"
import { PrimaryButton } from "../../components/PrimaryButton"
import { useOrderProgressStore } from "../../presentation/inventory/context/useOrderProgressStore"
import { routes } from "../../constants/routes"

export default function ResumenOrdenPage() {
  const router = useRouter()
  const { orderId, orderName, productsData } = useLocalSearchParams()
  const [summaryData, setSummaryData] = useState([])
  const { clearOrderProgress } = useOrderProgressStore()

  useEffect(() => {
    // Parse the products data and add warehouse/operator info
    let products = []
    try {
      products = productsData ? JSON.parse(productsData) : []
    } catch (error) {
      console.error("Error parsing products data:", error)
    }

    // Mock warehouse and operator assignments for each product
    const mockWarehouses = ["Bodega AQ", "Bodega Norte", "Bodega Sur", "Bodega Central"]
    const mockOperators = ["Juan Pérez", "María García", "Carlos López", "Ana Martínez"]

    const summaryWithDetails = products
      .filter((product) => product.current > 0) // Only show products that were actually scanned
      .map((product, index) => ({
        id: product.id,
        name: product.name,
        quantity: product.current,
        unit: product.unit,
        warehouse: mockWarehouses[index % mockWarehouses.length],
        operator: mockOperators[index % mockOperators.length],
      }))

    setSummaryData(summaryWithDetails)
  }, [productsData])

  const handleGoBack = () => {
    // Going back to escanear productos - maintain progress
    router.back()
  }

  const handleSend = () => {
    console.log("Sending summary data:", summaryData)
    // Clear progress after successful send
    clearOrderProgress(orderId)
    router.push(routes.MAIN_MENU)
  }

  return (
    <SecondaryLayout>
      {/* Header with back button and title */}
      <View className="p-6 border-b border-gray-200">
        <View className="flex-row items-center mb-4">
          <TouchableOpacity onPress={handleGoBack} className="flex-row items-center">
            <ArrowLeft size={24} color="#22c55e" />
            <Text className="text-green-500 font-bold text-lg ml-3">VOLVER</Text>
          </TouchableOpacity>
        </View>
        <PageTitle title="RESUMEN" subtitle={`${orderName} (${orderId})`} />
      </View>

      {/* Column Headers */}
      <View className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <View className="flex-row items-center">
          <View className="flex-2 mr-4">
            <Text className="text-lg font-bold text-gray-700">Producto</Text>
          </View>
          <View className="w-24 mr-4 items-center">
            <Text className="text-lg font-bold text-gray-700">Cantidad</Text>
          </View>
          <View className="w-28 mr-4 items-center">
            <Text className="text-lg font-bold text-gray-700">Bodega</Text>
          </View>
          <View className="w-28 items-center">
            <Text className="text-lg font-bold text-gray-700">Operador</Text>
          </View>
        </View>
      </View>

      {/* Products List */}
      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        {summaryData.length > 0 ? (
          summaryData.map((item) => <SummaryListItem key={item.id} item={item} />)
        ) : (
          <View className="flex-1 items-center justify-center p-12">
            <Text className="text-xl text-gray-500 text-center">No hay productos procesados para mostrar</Text>
          </View>
        )}
      </ScrollView>

      {/* Summary Footer */}
      {summaryData.length > 0 && (
        <View className="p-6 bg-green-50 border-t border-green-200">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-green-700">Total de productos procesados:</Text>
            <Text className="text-2xl font-bold text-green-600">{summaryData.length}</Text>
          </View>

          <PrimaryButton
            title="ENVIAR"
            onPress={handleSend}
            disabled={summaryData.length === 0}
            icon={Send}
            fullWidth
            size="large"
          />
        </View>
      )}
    </SecondaryLayout>
  )
}
