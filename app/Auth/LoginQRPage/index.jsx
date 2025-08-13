"use client"

import { useState } from "react"
import { View, Dimensions } from "react-native"
import { QrCode, User } from "lucide-react-native"
import { useRouter } from "expo-router"
import { MainLayout } from "../../../components/layout/MainLayout"
import { PageTitleWithLogo } from "../../../components/headers/PageTitleWithLogo"
import { PrimaryButton } from "../../../components/PrimaryButton"
import { routes } from "../../../constants/routes"

export default function LoginWithQRPage() {
  const router = useRouter()
  const [isScanning, setIsScanning] = useState(false)
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const contentPadding = width * 0.05 // 5% of screen width
  const qrIconSize = minDimension * 0.1 // 10% of smallest dimension
  const qrContainerSize = minDimension * 0.2 // 20% of smallest dimension
  const buttonSpacing = height * 0.02 // 2% of screen height
  const maxWidth = width * 0.6 // 60% of screen width

  const handleStartScan = () => {
    setIsScanning(true)
    // Simulate QR scanning
    setTimeout(() => {
      setIsScanning(false)
      // Navigate to main menu after successful scan
      router.push(routes.MAIN_MENU)
    }, 2000)
  }

  const handleGoToNormalLogin = () => {
    router.push(routes.LOGIN)
  }

  const handleLogout = () => {
    // Handle device shutdown
    console.log("Shutting down device...")
  }

  const handleSearch = () => {
    console.log("Search product...")
  }

  return (
    <MainLayout onLogoutPress={handleLogout} onSearchPress={handleSearch}>
      {/* Title with Logo */}
      <PageTitleWithLogo title="ESCANEAR CÓDIGO QR" />

      {/* Content centered by the page */}
      <View className="flex-1 items-center justify-center" style={{ padding: contentPadding }}>
        <View className="items-center w-full" style={{ maxWidth }}>
          <View
            className="bg-gray-100 rounded-2xl items-center justify-center"
            style={{
              width: qrContainerSize,
              height: qrContainerSize,
              marginBottom: height * 0.05,
            }}
          >
            <QrCode size={qrIconSize} color="#6b7280" />
          </View>

          <View className="w-full" style={{ gap: buttonSpacing }}>
            <PrimaryButton
              title={isScanning ? "Escaneando..." : "Iniciar Escaneo"}
              onPress={handleStartScan}
              disabled={isScanning}
              loading={isScanning}
              icon={QrCode}
              fullWidth
              size="large"
            />

            <PrimaryButton
              title="Ingresar Con Usuario"
              onPress={handleGoToNormalLogin}
              variant="secondary"
              fullWidth
              icon={User}
              size="large"
            />
          </View>
        </View>
      </View>
    </MainLayout>
  )
}
