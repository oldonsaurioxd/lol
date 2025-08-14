"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, Modal, Dimensions } from "react-native"
import { ArrowLeft, Scan, Keyboard, AlertCircle } from "lucide-react-native"
import { useRouter } from "expo-router"
import { SecondaryLayout } from "../../../components/layout/SecondaryLayout"
import { ManualCodeInputModal } from "../../../components/modals/ManualCodeInputModal"
import { DeveloperButton } from "../../../components/buttons/DeveloperButton"
import { PrimaryButton } from "../../../components/PrimaryButton"
import { useProductSearchStore } from "../../../presentation/products/context/useProductSearchStore"
import { useProductCodeMutation, useScanProductMutation } from "../../../presentation/products/useProductSearchQueries"
import { routes } from "../../../constants/routes"
import { PageTitle } from "../../../components/headers/PageTitle"

export default function ConsultScanPage() {
  const router = useRouter()
  const [showManualInput, setShowManualInput] = useState(false)
  const [isListening, setIsListening] = useState(true)
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const { isLoadingProduct, clearSearch } = useProductSearchStore()
  const productCodeMutation = useProductCodeMutation()
  const scanProductMutation = useScanProductMutation()

  // Fully responsive sizing for all screen sizes
  const isSmallScreen = width < 768
  const isMediumScreen = width >= 768 && width < 1024
  const isLargeScreen = width >= 1024

  // Responsive modal dimensions
  const getModalWidth = () => {
    if (isSmallScreen) return width * 0.9
    if (isMediumScreen) return width * 0.6
    return Math.min(width * 0.45, 500)
  }

  const getModalMaxHeight = () => {
    return height * 0.8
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
              pathname: routes.CONSULT_INFO,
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
              pathname: routes.CONSULT_INFO,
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

  // TODO: Remove in production - Developer button to simulate scan
  const handleDeveloperScan = () => {
    setIsListening(false)
    
    scanProductMutation.mutate(undefined, {
      onSuccess: (response) => {
        if (response.success && response.data) {
          const { productCode, containerId } = response.data
          handleScannedCode(productCode, containerId)
        } else {
          setErrorMessage("Error en el escaneo simulado")
          setShowError(true)
          setIsListening(true)
        }
      },
      onError: (error) => {
        console.error("Scan simulation error:", error)
        setErrorMessage("Error en el escaneo")
        setShowError(true)
        setIsListening(true)
      }
    })
  }

  // TODO: Implement real QR/Barcode scanning
  // This should be called when the actual scanner detects a code
  const handleRealScan = (scannedData) => {
    // Expected scannedData format: { productCode: string, containerId?: string }
    if (scannedData && scannedData.productCode) {
      handleScannedCode(scannedData.productCode, scannedData.containerId)
    }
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

          {/* TODO: Remove in production */}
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
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.8)",
            justifyContent: "center",
            alignItems: "center",
            padding: modalPadding,
          }}
        >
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
