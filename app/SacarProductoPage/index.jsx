"use client"

import { View } from "react-native"
import { ClipboardList, Package } from "lucide-react-native"
import { useRouter } from "expo-router"
import { MainLayout } from "../../components/layout/MainLayout"
import { MenuOptionItem } from "../../components/list-items/MenuOptionItem"
import { useAuthStore } from "../../presentation/auth/context/useAuthStore"
import { routes } from "../../constants/routes"
import { PageTitleWithLogo } from "../../components/headers/PageTitleWithLogo"

export default function SacarProductoPage() {
  const router = useRouter()
  const { logout } = useAuthStore()

  const handleGoBack = () => {
    router.push(routes.MAIN_MENU)
  }

  const handleLogout = () => {
    logout()
    router.push(routes.LOGIN)
  }

  const handleSync = () => {
    console.log("Syncing data...")
  }

  const handleSearch = () => {
    router.push(routes.CONSULTAR_PRODUCTO)
  }

  const handleTrabajarOrden = () => {
    router.push(routes.TRABAJAR_ORDEN)
  }

  const handleSacarProducto = () => {
    console.log("Navigate to direct product removal")
  }

  return (
    <MainLayout
      showBackButton={true}
      showSyncButton={true}
      onBackPress={handleGoBack}
      onSyncPress={handleSync}
      onLogoutPress={handleLogout}
      onSearchPress={handleSearch}
    >
      {/* Header with title and logo */}
      <PageTitleWithLogo title="SACAR PRODUCTO DE BODEGA" />

      {/* Content with equal-sized bento boxes */}
      <View className="flex-1 items-center justify-center p-8">
        <View className="w-full max-w-4xl">
          <View className="flex-row justify-center space-x-12">
            <View className="flex-1">
              <MenuOptionItem
                title="Trabajar Orden De Aplicación"
                subtitle="Procesar órdenes existentes"
                icon={ClipboardList}
                onPress={handleTrabajarOrden}
                iconColor="#3b82f6"
                iconBackgroundColor="bg-blue-100"
                counter={3}
              />
            </View>

            <View className="flex-1">
              <MenuOptionItem
                title="Sacar Producto De Bodega"
                subtitle="Retirar productos directamente"
                icon={Package}
                onPress={handleSacarProducto}
                iconColor="#10b981"
                iconBackgroundColor="bg-green-100"
              />
            </View>
          </View>
        </View>
      </View>
    </MainLayout>
  )
}
