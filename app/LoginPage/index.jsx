"use client"

import { useState } from "react"
import { View, TouchableOpacity } from "react-native"
import { Lock, QrCode } from "lucide-react-native"
import { useRouter } from "expo-router"
import { MainLayout } from "../../components/layout/MainLayout"
import { PageTitleWithLogo } from "../../components/headers/PageTitleWithLogo"
import { PrimaryButton } from "../../components/PrimaryButton"
import { UserSelectComponent } from "../../components/forms/UserSelectComponent"
import { NumericPadModal } from "../../components/modals/NumericPadModal"
import { useAuthStore } from "../../presentation/auth/context/useAuthStore"
import { useLoginMutation } from "../../presentation/auth/useAuthQueries"
import { routes } from "../../constants/routes"

export default function LoginPage() {
  const router = useRouter()
  const [showNumericPad, setShowNumericPad] = useState(false)

  const { selectedUser, password, setSelectedUser, setPassword, clearPassword } = useAuthStore()
  const loginMutation = useLoginMutation()

  const handleUserSelect = (user) => {
    setSelectedUser(user)
    setShowNumericPad(true)
  }

  const handlePasswordComplete = () => {
    if (selectedUser && password.length === 6) {
      loginMutation.mutate(
        { userId: selectedUser.id, password },
        {
          onSuccess: (response) => {
            if (response.success) {
              router.push(routes.MAIN_MENU)
            }
          },
        },
      )
    }
  }

  const handleQRLogin = () => {
    router.push(routes.LOGIN_QR)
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
      <PageTitleWithLogo title="INICIAR SESIÓN" />

      {/* Content centered by the page */}
      <View className="flex-1 items-center justify-center p-8">
        {/* User Selection Component */}
        <UserSelectComponent onUserSelect={handleUserSelect} />

        {/* Password Display */}
        <TouchableOpacity
          onPress={() => selectedUser && setShowNumericPad(true)}
          disabled={!selectedUser}
          className={`w-full border-2 rounded-2xl p-6 mb-8 flex-row items-center ${
            selectedUser ? "bg-white border-gray-300" : "bg-gray-100 border-gray-200"
          }`}
        >
          <Lock size={24} color={selectedUser ? "#6b7280" : "#9ca3af"} />
          <View className="flex-row ml-4 flex-1">
            {[...Array(6)].map((_, index) => (
              <View
                key={index}
                className={`w-4 h-4 rounded-full mx-1 ${index < password.length ? "bg-green-500" : "bg-gray-300"}`}
              />
            ))}
          </View>
        </TouchableOpacity>

        {/* Action Buttons */}
        <View className="w-full space-y-4">
          <PrimaryButton
            title="Ingresar"
            onPress={handlePasswordComplete}
            disabled={!selectedUser || password.length !== 6}
            loading={loginMutation.isPending}
            fullWidth
          />

          <PrimaryButton title="Ingresar Con QR" onPress={handleQRLogin} variant="secondary" fullWidth icon={QrCode} />
        </View>
      </View>

      {/* Numeric Pad Modal */}
      <NumericPadModal
        visible={showNumericPad}
        password={password}
        onClose={() => {
          setShowNumericPad(false)
          clearPassword()
        }}
        onPasswordChange={setPassword}
        onComplete={handlePasswordComplete}
        loading={loginMutation.isPending}
      />
    </MainLayout>
  )
}
