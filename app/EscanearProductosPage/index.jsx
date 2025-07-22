"use client"

import { useState, useEffect } from "react"
import { View, Text, ScrollView, TouchableOpacity, Modal } from "react-native"
import { Scan, CheckCircle, Package, ArrowLeft } from "lucide-react-native"
import { useRouter, useLocalSearchParams } from "expo-router"
import { SecondaryLayout } from "../../components/layout/SecondaryLayout"
import { ProductListItem } from "../../components/list-items/ProductListItem"
import { PrimaryButton } from "../../components/PrimaryButton"
import { ConfirmationModal } from "../../components/modals/ConfirmationModal"
import { useInventoryStore } from "../../presentation/inventory/context/useInventoryStore"
import { useOrderProgressStore } from "../../presentation/inventory/context/useOrderProgressStore"
import { useScanProductMutation } from "../../presentation/inventory/useInventoryQueries"
import { routes } from "../../constants/routes"
import { PageTitle } from "../../components/headers/PageTitle"

export default function EscanearProductosPage() {
  const router = useRouter()
  const { orderId, orderName } = useLocalSearchParams()
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [confirmationType, setConfirmationType] = useState("")
  const [scanResult, setScanResult] = useState(null)
  const [showScanResult, setShowScanResult] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [showError, setShowError] = useState(false)

  const { products, setProducts, isScanning } = useInventoryStore()
  const { saveOrderProgress, getOrderProgress, clearOrderProgress } = useOrderProgressStore()
  const scanMutation = useScanProductMutation()

  // Mock products data
  const mockProducts = [
    {
      id: 1,
      name: "Fertilizante NPK 20-20-20",
      needed: 6.0,
      current: 0,
      unit: "KG",
      status: "pending",
      scannedContainers: [],
    },
    {
      id: 2,
      name: "Sulfato de Potasio",
      needed: 0.43,
      current: 0,
      unit: "L",
      status: "pending",
      scannedContainers: [],
    },
    {
      id: 3,
      name: "Urea Granulada",
      needed: 2.5,
      current: 0,
      unit: "KG",
      status: "pending",
      scannedContainers: [],
    },
    {
      id: 4,
      name: "Micronutrientes Líquidos",
      needed: 1.2,
      current: 0,
      unit: "L",
      status: "pending",
      scannedContainers: [],
    },
    {
      id: 5,
      name: "Quelato de Hierro",
      needed: 0.8,
      current: 0,
      unit: "KG",
      status: "pending",
      scannedContainers: [],
    },
  ]

  useEffect(() => {
    // Try to load existing progress for this order
    const existingProgress = getOrderProgress(orderId)
    if (existingProgress && existingProgress.products) {
      setProducts(existingProgress.products)
    } else {
      setProducts(mockProducts)
    }
  }, [orderId, getOrderProgress, setProducts])

  // Save progress whenever products change
  useEffect(() => {
    if (products.length > 0 && orderId) {
      saveOrderProgress(orderId, products)
    }
  }, [products, orderId, saveOrderProgress])

  const handleGoBack = () => {
    setConfirmationType("back")
    setShowConfirmation(true)
  }

  const handleNext = () => {
    const allCompleted = products.every((p) => p.status === "completed")

    if (!allCompleted) {
      setConfirmationType("incomplete")
      setShowConfirmation(true)
    } else {
      router.push({
        pathname: routes.RESUMEN_ORDEN,
        params: {
          orderId,
          orderName,
          productsData: JSON.stringify(products),
        },
      })
    }
  }

  const handleConfirmAction = () => {
    setShowConfirmation(false)
    if (confirmationType === "incomplete") {
      // Go to resumen even if incomplete - maintain progress
      router.push({
        pathname: routes.RESUMEN_ORDEN,
        params: {
          orderId,
          orderName,
          productsData: JSON.stringify(products),
        },
      })
    } else {
      // Going back to orders list - clear progress and navigate
      clearOrderProgress(orderId)
      router.back()
    }
  }

  const handleScanProduct = async () => {
    const nextProduct = products.find((p) => p.status !== "completed")
    if (!nextProduct) {
      setErrorMessage("Todos los productos han sido completados")
      setShowError(true)
      return
    }

    scanMutation.mutate(nextProduct.id, {
      onSuccess: (response) => {
        if (response.success && response.data) {
          const { containerId, amount, containerType } = response.data
          setScanResult({
            productName: nextProduct.name,
            containerType,
            containerId,
            amount,
            unit: nextProduct.unit,
          })
          setShowScanResult(true)
        }
      },
      onError: (error) => {
        setErrorMessage(error.message || "Error al escanear el contenedor")
        setShowError(true)
      },
    })
  }

  const completedCount = products.filter((p) => p.status === "completed").length
  const totalCount = products.length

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
        <PageTitle title="ESCANEA LOS PRODUCTOS" subtitle={`${orderName} (${orderId})`} />
      </View>

      {/* Progress Summary */}
      <View className="p-6 bg-green-50 border-b border-green-200">
        <View className="flex-row items-center justify-between mb-3">
          <Text className="text-green-700 font-bold text-lg">
            Progreso: {completedCount}/{totalCount} productos
          </Text>
          <Text className="text-green-600 font-bold text-xl">{Math.round((completedCount / totalCount) * 100)}%</Text>
        </View>
        <View className="w-full bg-green-200 rounded-full h-3">
          <View
            className="h-3 bg-green-500 rounded-full"
            style={{ width: `${(completedCount / totalCount) * 100}%` }}
          />
        </View>
      </View>

      {/* Products List */}
      <ScrollView className="flex-1 p-6" showsVerticalScrollIndicator={false}>
        {products.map((product) => (
          <ProductListItem key={product.id} product={product} showProgress={true} showContainers={true} />
        ))}
      </ScrollView>

      {/* Scanning Button */}
      <View className="p-6 border-t border-gray-200">
        <PrimaryButton
          title={
            isScanning ? "ESCANEANDO..." : completedCount === totalCount ? "TODOS COMPLETADOS" : "ESCANEAR CONTENEDOR"
          }
          onPress={handleScanProduct}
          disabled={isScanning || completedCount === totalCount}
          loading={isScanning}
          variant="secondary"
          fullWidth
          icon={Scan}
          size="large"
        />

        <View className="flex-row justify-center space-x-6 mt-4">
          <PrimaryButton title="CANCELAR" onPress={handleGoBack} variant="danger" />
          <PrimaryButton title="SIGUIENTE" onPress={handleNext} variant="primary" />
        </View>
      </View>

      {/* Confirmation Modal */}
      <ConfirmationModal
        visible={showConfirmation}
        title={confirmationType === "back" ? "Cancelar Proceso" : "Proceso Incompleto"}
        message={
          confirmationType === "back"
            ? "¿Está seguro que desea volver a la lista de órdenes? Todo el progreso se perderá."
            : "No todos los productos han sido procesados. ¿Desea continuar de todas formas?"
        }
        onConfirm={handleConfirmAction}
        onCancel={() => setShowConfirmation(false)}
        confirmText={confirmationType === "back" ? "Volver a Lista" : "Continuar"}
        cancelText={confirmationType === "back" ? "Seguir Trabajando" : "Seguir Escaneando"}
      />

      {/* Success Scan Result Popup */}
      <Modal
        visible={showScanResult}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowScanResult(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white rounded-3xl p-8 mx-8 max-w-md">
            <View className="items-center mb-6">
              <View className="w-16 h-16 bg-green-100 rounded-full items-center justify-center mb-4">
                <CheckCircle size={32} color="#22c55e" />
              </View>
              <Text className="text-2xl font-bold text-gray-800 mb-2 text-center">¡Contenedor Escaneado!</Text>
            </View>

            {scanResult && (
              <View className="space-y-3 mb-6">
                <View className="bg-gray-50 p-4 rounded-xl">
                  <Text className="text-sm text-gray-600 mb-1">Producto</Text>
                  <Text className="text-lg font-bold text-gray-800">{scanResult.productName}</Text>
                </View>

                <View className="bg-gray-50 p-4 rounded-xl">
                  <Text className="text-sm text-gray-600 mb-1">Contenedor</Text>
                  <Text className="text-lg font-bold text-gray-800">
                    {scanResult.containerType} ({scanResult.containerId})
                  </Text>
                </View>

                <View className="bg-green-50 p-4 rounded-xl">
                  <Text className="text-sm text-green-600 mb-1">Cantidad Agregada</Text>
                  <Text className="text-2xl font-bold text-green-600">
                    {scanResult.amount} {scanResult.unit}
                  </Text>
                </View>
              </View>
            )}

            <PrimaryButton title="CONTINUAR" onPress={() => setShowScanResult(false)} fullWidth />
          </View>
        </View>
      </Modal>

      {/* Error Message Popup */}
      <Modal visible={showError} transparent={true} animationType="fade" onRequestClose={() => setShowError(false)}>
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white rounded-3xl p-8 mx-8 max-w-md">
            <View className="items-center mb-6">
              <View className="w-16 h-16 bg-red-100 rounded-full items-center justify-center mb-4">
                <Package size={32} color="#ef4444" />
              </View>
              <Text className="text-2xl font-bold text-gray-800 mb-2 text-center">Error</Text>
            </View>

            <View className="bg-red-50 p-4 rounded-xl mb-6">
              <Text className="text-lg text-red-700 text-center">{errorMessage}</Text>
            </View>

            <PrimaryButton title="CERRAR" onPress={() => setShowError(false)} variant="danger" fullWidth />
          </View>
        </View>
      </Modal>
    </SecondaryLayout>
  )
}
