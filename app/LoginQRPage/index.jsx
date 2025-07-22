"use client"

import { useState } from "react"
import { View } from "react-native"
import { QrCode, User } from "lucide-react-native"
import { useRouter } from "expo-router"
import { MainLayout } from "../../components/layout/MainLayout"
import { PageTitleWithLogo } from "../../components/headers/PageTitleWithLogo"
import { PrimaryButton } from "../../components/PrimaryButton"
import { routes } from "../../constants/routes"

export default function LoginQRPage() {
  const router = useRouter()
  const [isScanning, setIsScanning] = useState(false)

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
      <View className="flex-1 items-center justify-center p-8">
        <View className="items-center w-full max-w-md">
          <View className="w-32 h-32 bg-gray-100 rounded-2xl items-center justify-center mb-8">
            <QrCode size={64} color="#6b7280" />
          </View>

          <View className="w-full space-y-4">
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
