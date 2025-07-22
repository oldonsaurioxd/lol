"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, Modal } from "react-native"
import { ArrowLeft, Scan, Keyboard, AlertCircle } from "lucide-react-native"
import { useRouter } from "expo-router"
import { SecondaryLayout } from "../../components/layout/SecondaryLayout"
import { ManualCodeInputModal } from "../../components/modals/ManualCodeInputModal"
import { DeveloperButton } from "../../components/buttons/DeveloperButton"
import { PrimaryButton } from "../../components/PrimaryButton"
import { useProductSearchStore } from "../../presentation/products/context/useProductSearchStore"
import { useProductCodeMutation } from "../../presentation/products/useProductSearchQueries"
import { routes } from "../../constants/routes"
import { PageTitle } from "../../components/headers/PageTitle"

export default function ConsultarProductoPage() {
  const router = useRouter()
  const [showManualInput, setShowManualInput] = useState(false)
  const [isListening, setIsListening] = useState(true)
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const { isLoadingProduct, clearSearch } = useProductSearchStore()
  const productCodeMutation = useProductCodeMutation()

  const handleGoBack = () => {
    clearSearch()
    setIsListening(false)
    router.back()
  }

  const handleManualSearch = (code) => {
    setShowManualInput(false)
    setIsListening(false)

    productCodeMutation.mutate(
      { productCode: code },
      {
        onSuccess: (response) => {
          if (response.success) {
            router.push({
              pathname: routes.PRODUCT_INFO,
              params: {
                productCode: code,
                scanned: "false",
              },
            })
          } else {
            setErrorMessage(response.error || "Producto no encontrado")
            setShowError(true)
            setIsListening(true)
          }
        },
        onError: (error) => {
          console.error("Product lookup error:", error)
          setErrorMessage("Error al consultar el producto")
          setShowError(true)
          setIsListening(true)
        },
      },
    )
  }

  const handleScannedCode = (productCode, containerId) => {
    setIsListening(false)

    productCodeMutation.mutate(
      { productCode, containerId },
      {
        onSuccess: (response) => {
          if (response.success) {
            router.push({
              pathname: routes.PRODUCT_INFO,
              params: {
                productCode,
                containerId,
                scanned: "true",
              },
            })
          } else {
            setErrorMessage(response.error || "Producto no encontrado")
            setShowError(true)
            setIsListening(true)
          }
        },
        onError: (error) => {
          console.error("Product lookup error:", error)
          setErrorMessage("Error al consultar el producto")
          setShowError(true)
          setIsListening(true)
        },
      },
    )
  }

  // Developer button to simulate scan (remove in production)
  const handleDeveloperScan = () => {
    const mockCodes = ["1", "2", "3"] // Numeric IDs
    const mockContainers = ["CNT-001", "CNT-002", "CNT-003"]

    const randomCode = mockCodes[Math.floor(Math.random() * mockCodes.length)]
    const randomContainer = mockContainers[Math.floor(Math.random() * mockContainers.length)]

    handleScannedCode(randomCode, randomContainer)
  }

  return (
    <SecondaryLayout>
      {/* Header with back button and title */}
      <View className="p-6 border-b border-gray-200">
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity onPress={handleGoBack} className="flex-row items-center">
            <ArrowLeft size={24} color="#22c55e" />
            <Text className="text-green-500 font-bold text-lg ml-3">VOLVER</Text>
          </TouchableOpacity>

          {/* Small developer button in header */}
          <DeveloperButton title="DEV SCAN" onPress={handleDeveloperScan} disabled={!isListening} />
        </View>
        <PageTitle title="CONSULTAR PRODUCTO" subtitle="Escanea el código del producto" />
      </View>

      {/* Main Content */}
      <View className="flex-1 items-center justify-center p-8">
        <View className="items-center w-full max-w-md">
          {/* Scanner Icon */}
          <View
            className={`w-32 h-32 rounded-3xl items-center justify-center mb-8 ${
              isListening ? "bg-green-100" : "bg-gray-100"
            }`}
          >
            <Scan size={64} color={isListening ? "#22c55e" : "#6b7280"} />
          </View>

          {/* Status Text */}
          <Text className="text-2xl font-bold text-gray-800 text-center mb-4">
            {isListening ? "Esperando Escaneo..." : "Procesando..."}
          </Text>
          <Text className="text-lg text-gray-600 text-center mb-8">
            {isListening ? "Acerca el código del producto al escáner" : "Consultando información del producto"}
          </Text>

          {/* Manual Input Button */}
          {isListening && (
            <View className="w-full">
              <PrimaryButton
                title="INGRESAR CÓDIGO MANUALMENTE"
                onPress={() => setShowManualInput(true)}
                variant="secondary"
                icon={Keyboard}
                fullWidth
                size="large"
              />
            </View>
          )}
        </View>

        {/* Loading Overlay */}
        {isLoadingProduct && (
          <View className="absolute inset-0 bg-black/50 items-center justify-center">
            <View className="bg-white rounded-3xl p-8">
              <Text className="text-xl text-gray-800 text-center">Consultando producto...</Text>
            </View>
          </View>
        )}
      </View>

      {/* Manual Code Input Modal */}
      <ManualCodeInputModal
        visible={showManualInput}
        onClose={() => setShowManualInput(false)}
        onSearch={handleManualSearch}
        loading={isLoadingProduct}
      />

      {/* Error Modal */}
      <Modal visible={showError} transparent={true} animationType="fade" onRequestClose={() => setShowError(false)}>
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white rounded-3xl p-8 mx-8 max-w-md">
            <View className="items-center mb-6">
              <View className="w-16 h-16 bg-red-100 rounded-full items-center justify-center mb-4">
                <AlertCircle size={32} color="#ef4444" />
              </View>
              <Text className="text-2xl font-bold text-gray-800 mb-2 text-center">Producto No Encontrado</Text>
            </View>

            <View className="bg-red-50 p-4 rounded-xl mb-6">
              <Text className="text-lg text-red-700 text-center">{errorMessage}</Text>
            </View>

            <PrimaryButton title="INTENTAR DE NUEVO" onPress={() => setShowError(false)} variant="primary" fullWidth />
          </View>
        </View>
      </Modal>
    </SecondaryLayout>
  )
}
