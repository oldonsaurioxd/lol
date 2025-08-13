"use client"
//TODO: Refactor to functional component with hooks
import { useState } from "react"
import { View, Text, TouchableOpacity, Modal, Dimensions } from "react-native"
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

  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const { isLoadingProduct, clearSearch } = useProductSearchStore()
  const productCodeMutation = useProductCodeMutation()

  // Fully responsive sizing for all screen sizes
  const isSmallScreen = width < 768
  const isMediumScreen = width >= 768 && width < 1024
  const isLargeScreen = width >= 1024

  // Responsive modal dimensions
  const getModalWidth = () => {
    if (isSmallScreen) return width * 0.9 // 90% on small screens
    if (isMediumScreen) return width * 0.6 // 60% on medium screens
    return Math.min(width * 0.45, 500) // Max 500px on large screens
  }

  const getModalMaxHeight = () => {
    return height * 0.8 // Never exceed 80% of screen height
  }

  // Calculate responsive sizes
  const padding = minDimension * 0.04
  const marginBottom = minDimension * 0.02
  const scannerIconSize = minDimension * 0.1
  const scannerContainerSize = minDimension * 0.2
  const statusFontSize = minDimension * 0.04
  const descriptionFontSize = minDimension * 0.028
  const modalTitleFontSize = isSmallScreen ? minDimension * 0.045 : Math.min(minDimension * 0.035, 28)
  const modalTextFontSize = isSmallScreen ? minDimension * 0.032 : Math.min(minDimension * 0.025, 20)
  const modalPadding = isSmallScreen ? minDimension * 0.045 : Math.min(minDimension * 0.035, 28)
  const iconSize = isSmallScreen ? minDimension * 0.06 : Math.min(minDimension * 0.05, 40)
  const iconContainerSize = isSmallScreen ? minDimension * 0.12 : Math.min(minDimension * 0.1, 80)
  const maxWidth = width * 0.7
  const borderRadius = isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20)
  const minButtonHeight = isSmallScreen ? minDimension * 0.08 : Math.min(minDimension * 0.06, 48)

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
      <View className="border-b border-gray-200" style={{ padding }}>
        <View className="flex-row items-center justify-between" style={{ marginBottom }}>
          <TouchableOpacity onPress={handleGoBack} className="flex-row items-center">
            <ArrowLeft size={minDimension * 0.035} color="#22c55e" />
            <Text className="text-green-500 font-bold ml-3" style={{ fontSize: minDimension * 0.028 }}>
              VOLVER
            </Text>
          </TouchableOpacity>

          {/* Small developer button in header */}
          <DeveloperButton title="DEV SCAN" onPress={handleDeveloperScan} disabled={!isListening} />
        </View>
        <PageTitle title="CONSULTAR PRODUCTO" subtitle="Escanea el código del producto" />
      </View>

      {/* Main Content */}
      <View className="flex-1 items-center justify-center" style={{ padding }}>
        <View className="items-center w-full" style={{ maxWidth }}>
          {/* Scanner Icon */}
          <View
            className={`rounded-3xl items-center justify-center ${isListening ? "bg-green-100" : "bg-gray-100"}`}
            style={{
              width: scannerContainerSize,
              height: scannerContainerSize,
              marginBottom: height * 0.05,
            }}
          >
            <Scan size={scannerIconSize} color={isListening ? "#22c55e" : "#6b7280"} />
          </View>

          {/* Status Text */}
          <Text
            className="font-bold text-gray-800 text-center"
            style={{
              fontSize: statusFontSize,
              marginBottom: marginBottom,
            }}
          >
            {isListening ? "Esperando Escaneo..." : "Procesando..."}
          </Text>
          <Text
            className="text-gray-600 text-center"
            style={{
              fontSize: descriptionFontSize,
              marginBottom: height * 0.05,
            }}
          >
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
            <View className="bg-white rounded-3xl" style={{ padding: modalPadding }}>
              <Text className="text-gray-800 text-center" style={{ fontSize: modalTextFontSize }}>
                Consultando producto...
              </Text>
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
      <Modal
        visible={showError}
        animationType="fade"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowError(false)}
      >
        {/* Full screen darker background */}
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.8)", // Darker background
            justifyContent: "center",
            alignItems: "center",
            padding: modalPadding,
          }}
        >
          {/* Responsive centered modal content */}
          <View
            className="bg-white shadow-2xl"
            style={{
              width: getModalWidth(),
              maxHeight: getModalMaxHeight(),
              borderRadius: borderRadius,
              padding: modalPadding,
            }}
          >
            <View className="items-center" style={{ marginBottom: modalPadding * 0.75 }}>
              <View
                className="bg-red-100 rounded-full items-center justify-center"
                style={{
                  width: iconContainerSize,
                  height: iconContainerSize,
                  marginBottom: modalPadding * 0.5,
                }}
              >
                <AlertCircle size={iconSize} color="#ef4444" />
              </View>
              <Text
                className="font-bold text-gray-800 text-center"
                style={{
                  fontSize: modalTitleFontSize,
                  marginBottom: modalPadding * 0.25,
                  lineHeight: modalTitleFontSize * 1.3,
                }}
              >
                Producto No Encontrado
              </Text>
            </View>

            <View
              className="bg-red-50 rounded-xl"
              style={{
                padding: modalPadding * 0.5,
                marginBottom: modalPadding * 0.75,
              }}
            >
              <Text
                className="text-red-700 text-center"
                style={{
                  fontSize: modalTextFontSize,
                  lineHeight: modalTextFontSize * 1.4,
                }}
              >
                {errorMessage}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => setShowError(false)}
              className="bg-red-500"
              style={{
                padding: modalPadding * 0.4,
                borderRadius: borderRadius * 0.8,
                minHeight: minButtonHeight,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                className="text-white font-bold text-center"
                style={{
                  fontSize: modalTextFontSize,
                  lineHeight: modalTextFontSize * 1.2,
                }}
              >
                INTENTAR DE NUEVO
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SecondaryLayout>
  )
}
