"use client"

import { useState, useEffect } from "react"
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from "react-native"
import { Send, ArrowLeft } from "lucide-react-native"
import { useRouter, useLocalSearchParams } from "expo-router"
import { SecondaryLayout } from "../../../components/layout/SecondaryLayout"
import { PageTitle } from "../../../components/headers/PageTitle"
import { SummaryListItem } from "../../../components/list-items/SummaryListItem"
import { PrimaryButton } from "../../../components/PrimaryButton"
import { useOrderProgressStore } from "../../../presentation/inventory/context/useOrderProgressStore"
import { routes } from "../../../constants/routes"

export default function TakeOutSummaryPage() {
  const router = useRouter()
  const { orderId, orderName, productsData } = useLocalSearchParams()
  const [summaryData, setSummaryData] = useState([])
  const { clearOrderProgress } = useOrderProgressStore()

  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Much smaller sizes for better fit on small devices
  const padding = minDimension * 0.02 // Reduced from 0.03
  const marginBottom = minDimension * 0.015 // Reduced from 0.02
  const headerFontSize = minDimension * 0.02 // Reduced from 0.025
  const emptyStateFontSize = minDimension * 0.025 // Reduced from 0.032
  const summaryFontSize = minDimension * 0.022 // Reduced from 0.028
  const summaryCountFontSize = minDimension * 0.028 // Reduced from 0.035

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
      <View className="border-b border-gray-200" style={{ padding }}>
        <View className="flex-row items-center" style={{ marginBottom }}>
          <TouchableOpacity onPress={handleGoBack} className="flex-row items-center">
            <ArrowLeft size={minDimension * 0.03} color="#22c55e" />
            <Text className="text-green-500 font-bold ml-3" style={{ fontSize: minDimension * 0.025 }}>
              VOLVER
            </Text>
          </TouchableOpacity>
        </View>
        <PageTitle title="RESUMEN" subtitle={`${orderName} (${orderId})`} />
      </View>

      {/* Column Headers */}
      <View
        className="bg-gray-50 border-b border-gray-200"
        style={{ paddingHorizontal: padding, paddingVertical: padding * 0.6 }}
      >
        <View className="flex-row items-center">
          <View className="flex-2" style={{ marginRight: padding }}>
            <Text className="font-bold text-gray-700" style={{ fontSize: headerFontSize }}>
              Producto
            </Text>
          </View>
          <View className="items-center" style={{ width: width * 0.13, marginRight: padding }}>
            <Text className="font-bold text-gray-700" style={{ fontSize: headerFontSize }}>
              Cantidad
            </Text>
          </View>
          <View className="items-center" style={{ width: width * 0.16, marginRight: padding }}>
            <Text className="font-bold text-gray-700" style={{ fontSize: headerFontSize }}>
              Bodega
            </Text>
          </View>
          <View className="items-center" style={{ width: width * 0.16 }}>
            <Text className="font-bold text-gray-700" style={{ fontSize: headerFontSize }}>
              Operador
            </Text>
          </View>
        </View>
      </View>

      {/* Products List */}
      <ScrollView className="flex-1" style={{ padding: padding * 0.6 }} showsVerticalScrollIndicator={false}>
        {summaryData.length > 0 ? (
          summaryData.map((item) => <SummaryListItem key={item.id} item={item} />)
        ) : (
          <View className="flex-1 items-center justify-center" style={{ padding: padding * 1.5 }}>
            <Text className="text-gray-500 text-center" style={{ fontSize: emptyStateFontSize }}>
              No hay productos procesados para mostrar
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Summary Footer */}
      {summaryData.length > 0 && (
        <View className="bg-green-50 border-t border-green-200" style={{ padding }}>
          <View className="flex-row justify-between items-center" style={{ marginBottom }}>
            <Text className="text-green-700 font-bold" style={{ fontSize: summaryFontSize }}>
              Total de productos procesados:
            </Text>
            <Text className="text-green-600 font-bold" style={{ fontSize: summaryCountFontSize }}>
              {summaryData.length}
            </Text>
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
