"use client"

import { useEffect } from "react"
import { View, Text, ScrollView, TouchableOpacity } from "react-native"
import { ArrowLeft, Package, MapPin, Scan } from "lucide-react-native"
import { useRouter, useLocalSearchParams } from "expo-router"
import { SecondaryLayout } from "../../components/layout/SecondaryLayout"
import { WarehouseStockCard } from "../../components/cards/WarehouseStockCard"
import { useProductSearchStore } from "../../presentation/products/context/useProductSearchStore"
import { useProductCodeMutation } from "../../presentation/products/useProductSearchQueries"
import { formatNumber } from "../../utils/formatNumber"

export default function ProductInfoPage() {
  const router = useRouter()
  const { productCode, containerId, scanned } = useLocalSearchParams()

  const { selectedProduct, containerInfo, isLoadingProduct } = useProductSearchStore()
  const productCodeMutation = useProductCodeMutation()

  const isScanned = scanned === "true"

  useEffect(() => {
    if (productCode && !selectedProduct) {
      productCodeMutation.mutate({
        productCode,
        containerId: isScanned ? containerId : null,
      })
    }
  }, [productCode, containerId, isScanned])

  const handleGoBack = () => {
    router.back()
  }

  if (isLoadingProduct || !selectedProduct) {
    return (
      <SecondaryLayout>
        <View className="flex-1 items-center justify-center">
          <Text className="text-xl text-gray-600">Cargando información del producto...</Text>
        </View>
      </SecondaryLayout>
    )
  }

  const totalStock = selectedProduct.warehouses.reduce((sum, warehouse) => sum + warehouse.stock, 0)

  return (
    <SecondaryLayout>
      {/* Product header with icon and title */}
      <View className="p-6 border-b border-gray-200">
        <View className="flex-row items-center mb-4">
          <TouchableOpacity onPress={handleGoBack} className="flex-row items-center">
            <ArrowLeft size={24} color="#22c55e" />
            <Text className="text-green-500 font-bold text-lg ml-3">VOLVER</Text>
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center">
          <View className="w-16 h-16 bg-blue-100 rounded-2xl items-center justify-center mr-4">
            <Package size={32} color="#3b82f6" />
          </View>

          <View className="flex-1">
            <Text className="text-2xl font-bold text-gray-800">{selectedProduct.name}</Text>
            <Text className="text-lg text-gray-600">
              {selectedProduct.code} • {selectedProduct.category}
            </Text>
            {isScanned && (
              <View className="flex-row items-center mt-1">
                <Scan size={16} color="#22c55e" />
                <Text className="text-green-700 font-semibold ml-2">Escaneado</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Total Stock Summary */}
        <View className="p-6 bg-green-50 border-b border-green-200">
          <View className="items-center">
            <Text className="text-lg text-green-700 font-semibold mb-2">Stock Total</Text>
            <Text className="text-4xl font-bold text-green-600">
              {formatNumber(totalStock)} {selectedProduct.unit}
            </Text>
            <Text className="text-base text-green-600 mt-1">
              En {selectedProduct.warehouses.length} bodega{selectedProduct.warehouses.length !== 1 ? "s" : ""}
            </Text>
          </View>
        </View>

        {/* Container Information (only if scanned) */}
        {isScanned && containerInfo && (
          <View className="p-6 bg-blue-50 border-b border-blue-200">
            <View className="flex-row items-center mb-3">
              <Scan size={24} color="#3b82f6" />
              <Text className="text-xl font-bold text-gray-800 ml-3">Contenedor</Text>
            </View>
            <View className="bg-white rounded-2xl p-4 border-2 border-blue-200">
              <View className="flex-row justify-between items-center mb-2">
                <Text className="text-base font-semibold text-gray-700">Tipo:</Text>
                <Text className="text-base text-gray-800">{containerInfo.containerType}</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-base font-semibold text-gray-700">Cantidad:</Text>
                <Text className="text-xl font-bold text-blue-600">
                  {formatNumber(containerInfo.amount)} {selectedProduct.unit}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Warehouse Stock */}
        <View className="p-6">
          <View className="flex-row items-center mb-4">
            <MapPin size={24} color="#f59e0b" />
            <Text className="text-xl font-bold text-gray-800 ml-3">Stock por Bodega</Text>
          </View>
          {selectedProduct.warehouses.map((warehouse) => (
            <WarehouseStockCard key={warehouse.warehouseId} warehouse={warehouse} />
          ))}
        </View>
      </ScrollView>
    </SecondaryLayout>
  )
}
