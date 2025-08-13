"use client"

import { useEffect } from "react"
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from "react-native"
import { ArrowLeft, Package, MapPin, Scan } from "lucide-react-native"
import { useRouter, useLocalSearchParams } from "expo-router"
import { SecondaryLayout } from "../../../components/layout/SecondaryLayout"
import { WarehouseStockCard } from "../../../components/cards/WarehouseStockCard"
import { useProductSearchStore } from "../../../presentation/products/context/useProductSearchStore"
import { useProductCodeMutation } from "../../../presentation/products/useProductSearchQueries"
import { formatNumber } from "../../../utils/formatNumber"

export default function ConsultInfoPage() {
  const router = useRouter()
  const { productCode, containerId, scanned } = useLocalSearchParams()

  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const { selectedProduct, containerInfo, isLoadingProduct } = useProductSearchStore()
  const productCodeMutation = useProductCodeMutation()

  const isScanned = scanned === "true"

  // Calculate responsive sizes
  const padding = minDimension * 0.03 // 3% of smallest dimension
  const marginBottom = minDimension * 0.02 // 2% of smallest dimension
  const titleFontSize = minDimension * 0.04 // 4% of smallest dimension
  const subtitleFontSize = minDimension * 0.025 // 2.5% of smallest dimension
  const stockFontSize = minDimension * 0.06 // 6% of smallest dimension
  const stockLabelFontSize = minDimension * 0.028 // 2.8% of smallest dimension
  const stockSubtextFontSize = minDimension * 0.022 // 2.2% of smallest dimension
  const sectionTitleFontSize = minDimension * 0.032 // 3.2% of smallest dimension
  const containerLabelFontSize = minDimension * 0.022 // 2.2% of smallest dimension
  const containerValueFontSize = minDimension * 0.025 // 2.5% of smallest dimension
  const containerQuantityFontSize = minDimension * 0.035 // 3.5% of smallest dimension
  const loadingFontSize = minDimension * 0.032 // 3.2% of smallest dimension
  const iconSize = minDimension * 0.05 // 5% of smallest dimension
  const productIconSize = minDimension * 0.05 // 5% of smallest dimension
  const iconContainerSize = minDimension * 0.1 // 10% of smallest dimension
  const scanIconSize = minDimension * 0.025 // 2.5% of smallest dimension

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
          <Text className="text-gray-600" style={{ fontSize: loadingFontSize }}>
            Cargando información del producto...
          </Text>
        </View>
      </SecondaryLayout>
    )
  }

  const totalStock = selectedProduct.warehouses.reduce((sum, warehouse) => sum + warehouse.stock, 0)

  return (
    <SecondaryLayout>
      {/* Product header with icon and title */}
      <View className="border-b border-gray-200" style={{ padding }}>
        <View className="flex-row items-center" style={{ marginBottom }}>
          <TouchableOpacity onPress={handleGoBack} className="flex-row items-center">
            <ArrowLeft size={minDimension * 0.035} color="#22c55e" />
            <Text className="text-green-500 font-bold ml-3" style={{ fontSize: minDimension * 0.028 }}>
              VOLVER
            </Text>
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center">
          <View
            className="bg-blue-100 rounded-2xl items-center justify-center"
            style={{
              width: iconContainerSize,
              height: iconContainerSize,
              marginRight: padding,
            }}
          >
            <Package size={productIconSize} color="#3b82f6" />
          </View>

          <View className="flex-1">
            <Text className="font-bold text-gray-800" style={{ fontSize: titleFontSize }}>
              {selectedProduct.name}
            </Text>
            <Text className="text-gray-600" style={{ fontSize: subtitleFontSize }}>
              {selectedProduct.code} • {selectedProduct.category}
            </Text>
            {isScanned && (
              <View className="flex-row items-center" style={{ marginTop: marginBottom * 0.25 }}>
                <Scan size={scanIconSize} color="#22c55e" />
                <Text className="text-green-700 font-semibold ml-2" style={{ fontSize: containerLabelFontSize }}>
                  Escaneado
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Total Stock Summary */}
        <View className="bg-green-50 border-b border-green-200" style={{ padding }}>
          <View className="items-center">
            <Text
              className="text-green-700 font-semibold"
              style={{ fontSize: stockLabelFontSize, marginBottom: marginBottom * 0.5 }}
            >
              Stock Total
            </Text>
            <Text className="font-bold text-green-600" style={{ fontSize: stockFontSize }}>
              {formatNumber(totalStock)} {selectedProduct.unit}
            </Text>
            <Text className="text-green-600" style={{ fontSize: stockSubtextFontSize, marginTop: marginBottom * 0.25 }}>
              En {selectedProduct.warehouses.length} bodega{selectedProduct.warehouses.length !== 1 ? "s" : ""}
            </Text>
          </View>
        </View>

        {/* Container Information (only if scanned) */}
        {isScanned && containerInfo && (
          <View className="bg-blue-50 border-b border-blue-200" style={{ padding }}>
            <View className="flex-row items-center" style={{ marginBottom: marginBottom * 0.75 }}>
              <Scan size={iconSize} color="#3b82f6" />
              <Text className="font-bold text-gray-800 ml-3" style={{ fontSize: sectionTitleFontSize }}>
                Contenedor
              </Text>
            </View>
            <View className="bg-white rounded-2xl border-2 border-blue-200" style={{ padding: padding * 0.75 }}>
              <View className="flex-row justify-between items-center" style={{ marginBottom: marginBottom * 0.5 }}>
                <Text className="font-semibold text-gray-700" style={{ fontSize: containerLabelFontSize }}>
                  Tipo:
                </Text>
                <Text className="text-gray-800" style={{ fontSize: containerValueFontSize }}>
                  {containerInfo.containerType}
                </Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="font-semibold text-gray-700" style={{ fontSize: containerLabelFontSize }}>
                  Cantidad:
                </Text>
                <Text className="font-bold text-blue-600" style={{ fontSize: containerQuantityFontSize }}>
                  {formatNumber(containerInfo.amount)} {selectedProduct.unit}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Warehouse Stock */}
        <View style={{ padding }}>
          <View className="flex-row items-center" style={{ marginBottom }}>
            <MapPin size={iconSize} color="#f59e0b" />
            <Text className="font-bold text-gray-800 ml-3" style={{ fontSize: sectionTitleFontSize }}>
              Stock por Bodega
            </Text>
          </View>
          {selectedProduct.warehouses.map((warehouse) => (
            <WarehouseStockCard key={warehouse.warehouseId} warehouse={warehouse} />
          ))}
        </View>
      </ScrollView>
    </SecondaryLayout>
  )
}
