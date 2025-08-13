"use client"
//TODO: Refactor to functional component with hooks
import { useState, useEffect } from "react"
import { View, Text, ScrollView, TouchableOpacity, Modal, Dimensions } from "react-native"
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

  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const { products, setProducts, isScanning } = useInventoryStore()
  const { saveOrderProgress, getOrderProgress, clearOrderProgress } = useOrderProgressStore()
  const scanMutation = useScanProductMutation()

  // Fully responsive sizing for all screen sizes
  const isSmallScreen = width < 768
  const isMediumScreen = width >= 768 && width < 1024
  const isLargeScreen = width >= 1024

  // Responsive modal dimensions
  const getModalWidth = () => {
    if (isSmallScreen) return width * 0.9 // 90% on small screens
    if (isMediumScreen) return width * 0.65 // 65% on medium screens
    return Math.min(width * 0.5, 600) // Max 600px on large screens
  }

  const getModalMaxHeight = () => {
    return height * 0.8 // Never exceed 80% of screen height
  }

  // Responsive font sizes and spacing
  const padding = minDimension * 0.03
  const marginBottom = minDimension * 0.02
  const progressFontSize = minDimension * 0.028
  const progressPercentFontSize = minDimension * 0.032
  const progressHeight = minDimension * 0.015
  const buttonSpacing = minDimension * 0.025
  const modalPadding = isSmallScreen ? minDimension * 0.045 : Math.min(minDimension * 0.035, 28)
  const modalTitleFontSize = isSmallScreen ? minDimension * 0.045 : Math.min(minDimension * 0.035, 28)
  const modalTextFontSize = isSmallScreen ? minDimension * 0.032 : Math.min(minDimension * 0.025, 20)
  const modalLabelFontSize = isSmallScreen ? minDimension * 0.025 : Math.min(minDimension * 0.02, 16)
  const modalQuantityFontSize = isSmallScreen ? minDimension * 0.04 : Math.min(minDimension * 0.032, 26)
  const iconSize = isSmallScreen ? minDimension * 0.06 : Math.min(minDimension * 0.05, 40)
  const iconContainerSize = isSmallScreen ? minDimension * 0.12 : Math.min(minDimension * 0.1, 80)
  const borderRadius = isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20)
  const minButtonHeight = isSmallScreen ? minDimension * 0.08 : Math.min(minDimension * 0.06, 48)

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
      <View className="border-b border-gray-200" style={{ padding }}>
        <View className="flex-row items-center" style={{ marginBottom }}>
          <TouchableOpacity onPress={handleGoBack} className="flex-row items-center">
            <ArrowLeft size={minDimension * 0.035} color="#22c55e" />
            <Text className="text-green-500 font-bold ml-3" style={{ fontSize: minDimension * 0.028 }}>
              VOLVER
            </Text>
          </TouchableOpacity>
        </View>
        <PageTitle title="ESCANEA LOS PRODUCTOS" subtitle={`${orderName} (${orderId})`} />
      </View>

      {/* Progress Summary */}
      <View className="bg-green-50 border-b border-green-200" style={{ padding }}>
        <View className="flex-row items-center justify-between" style={{ marginBottom: marginBottom * 0.75 }}>
          <Text className="text-green-700 font-bold" style={{ fontSize: progressFontSize }}>
            Progreso: {completedCount}/{totalCount} productos
          </Text>
          <Text className="text-green-600 font-bold" style={{ fontSize: progressPercentFontSize }}>
            {Math.round((completedCount / totalCount) * 100)}%
          </Text>
        </View>
        <View className="w-full bg-green-200 rounded-full" style={{ height: progressHeight }}>
          <View
            className="bg-green-500 rounded-full"
            style={{
              width: `${(completedCount / totalCount) * 100}%`,
              height: progressHeight,
            }}
          />
        </View>
      </View>

      {/* Products List */}
      <ScrollView className="flex-1" style={{ padding }} showsVerticalScrollIndicator={false}>
        {products.map((product) => (
          <ProductListItem key={product.id} product={product} showProgress={true} showContainers={true} />
        ))}
      </ScrollView>

      {/* Scanning Button */}
      <View className="border-t border-gray-200" style={{ padding }}>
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

        <View className="flex-row justify-center" style={{ gap: buttonSpacing, marginTop: buttonSpacing }}>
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

      {/* Success Scan Result Modal */}
      <Modal
        visible={showScanResult}
        animationType="fade"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowScanResult(false)}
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
                className="bg-green-100 rounded-full items-center justify-center"
                style={{
                  width: iconContainerSize,
                  height: iconContainerSize,
                  marginBottom: modalPadding * 0.5,
                }}
              >
                <CheckCircle size={iconSize} color="#22c55e" />
              </View>
              <Text
                className="font-bold text-gray-800 text-center"
                style={{
                  fontSize: modalTitleFontSize,
                  marginBottom: modalPadding * 0.25,
                  lineHeight: modalTitleFontSize * 1.3,
                }}
              >
                ¡Contenedor Escaneado!
              </Text>
            </View>

            {scanResult && (
              <View style={{ gap: modalPadding * 0.375, marginBottom: modalPadding * 0.75 }}>
                <View className="bg-gray-50 rounded-xl" style={{ padding: modalPadding * 0.5 }}>
                  <Text
                    className="text-gray-600"
                    style={{ fontSize: modalLabelFontSize, marginBottom: modalPadding * 0.125 }}
                  >
                    Producto
                  </Text>
                  <Text
                    className="font-bold text-gray-800"
                    style={{
                      fontSize: modalTextFontSize,
                      lineHeight: modalTextFontSize * 1.3,
                    }}
                  >
                    {scanResult.productName}
                  </Text>
                </View>

                <View className="bg-gray-50 rounded-xl" style={{ padding: modalPadding * 0.5 }}>
                  <Text
                    className="text-gray-600"
                    style={{ fontSize: modalLabelFontSize, marginBottom: modalPadding * 0.125 }}
                  >
                    Contenedor
                  </Text>
                  <Text
                    className="font-bold text-gray-800"
                    style={{
                      fontSize: modalTextFontSize,
                      lineHeight: modalTextFontSize * 1.3,
                    }}
                  >
                    {scanResult.containerType} ({scanResult.containerId})
                  </Text>
                </View>

                <View className="bg-green-50 rounded-xl" style={{ padding: modalPadding * 0.5 }}>
                  <Text
                    className="text-green-600"
                    style={{ fontSize: modalLabelFontSize, marginBottom: modalPadding * 0.125 }}
                  >
                    Cantidad Agregada
                  </Text>
                  <Text
                    className="font-bold text-green-600"
                    style={{
                      fontSize: modalQuantityFontSize,
                      lineHeight: modalQuantityFontSize * 1.3,
                    }}
                  >
                    {scanResult.amount} {scanResult.unit}
                  </Text>
                </View>
              </View>
            )}

            <TouchableOpacity
              onPress={() => setShowScanResult(false)}
              className="bg-green-500"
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
                CONTINUAR
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
                <Package size={iconSize} color="#ef4444" />
              </View>
              <Text
                className="font-bold text-gray-800 text-center"
                style={{
                  fontSize: modalTitleFontSize,
                  marginBottom: modalPadding * 0.25,
                  lineHeight: modalTitleFontSize * 1.3,
                }}
              >
                Error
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
                CERRAR
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SecondaryLayout>
  )
}
