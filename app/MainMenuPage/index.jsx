"use client"

import { View, Dimensions } from "react-native"
import { Package, RotateCcw, ArrowRightLeft } from "lucide-react-native"
import { useRouter } from "expo-router"
import { MainLayout } from "../../components/layout/MainLayout"
import { PageTitleWithLogo } from "../../components/headers/PageTitleWithLogo"
import { MenuOptionItem } from "../../components/list-items/MenuOptionItem"
import { useAuthStore } from "../../presentation/auth/context/useAuthStore"
import { routes } from "../../constants/routes"

export default function MainMenuPage() {
  const router = useRouter()
  const { logout } = useAuthStore()
  const { width, height } = Dimensions.get("window")

  // Reduced spacing for better fit
  const contentPadding = width * 0.04 // Reduced from 0.05
  const itemSpacing = width * 0.03 // Reduced from 0.04
  const maxWidth = width * 0.95 // Increased from 0.9

  const handleLogout = () => {
    logout()
    router.push(routes.LOGIN)
  }

  const handleSearch = () => {
    router.push(routes.CONSULTAR_PRODUCTO)
  }

  const handleSacarProducto = () => {
    router.push(routes.SACAR_PRODUCTO)
  }

  const handleDevolverProducto = () => {
    console.log("Navigate to return product")
  }

  const handleTraspaso = () => {
    console.log("Navigate to transfer")
  }

  return (
    <MainLayout showLogoutButton={true} onLogoutPress={handleLogout} onSearchPress={handleSearch}>
      {/* Title with Logo */}
      <PageTitleWithLogo title="MENÚ PRINCIPAL" logoSize="small" />

      {/* Content centered with equal-sized bento boxes */}
      <View className="flex-1 items-center justify-center" style={{ padding: contentPadding }}>
        <View style={{ width: "100%", maxWidth }}>
          <View className="flex-row justify-center" style={{ gap: itemSpacing }}>
            <View className="flex-1">
              <MenuOptionItem
                title="Sacar Producto De Bodega"
                icon={Package}
                onPress={handleSacarProducto}
                iconColor="#3b82f6"
                iconBackgroundColor="bg-blue-100"
              />
            </View>

            <View className="flex-1">
              <MenuOptionItem
                title="Devolver Producto A Bodega"
                icon={RotateCcw}
                onPress={handleDevolverProducto}
                iconColor="#10b981"
                iconBackgroundColor="bg-green-100"
              />
            </View>

            <View className="flex-1">
              <MenuOptionItem
                title="Traspaso"
                icon={ArrowRightLeft}
                onPress={handleTraspaso}
                iconColor="#f59e0b"
                iconBackgroundColor="bg-yellow-100"
              />
            </View>
          </View>
        </View>
      </View>
    </MainLayout>
  )
}
