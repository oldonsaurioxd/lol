"use client"

import { useState } from "react"
import { View, TouchableOpacity, Dimensions, Text } from "react-native"
import { Lock, QrCode, AlertCircle } from "lucide-react-native"
import { useRouter } from "expo-router"
import { MainLayout } from "../../../components/layout/MainLayout"
import { PageTitleWithLogo } from "../../../components/headers/PageTitleWithLogo"
import { PrimaryButton } from "../../../components/PrimaryButton"
import { UserSelectComponent } from "../../../components/forms/UserSelectComponent"
import { NumericPadModal } from "../../../components/modals/NumericPadModal"
import { useAuthStore } from "../../../presentation/auth/context/useAuthStore"
import { useLoginMutation } from "../../../presentation/auth/useAuthQueries"
import { routes } from "../../../constants/routes"

export default function LoginPage() {
  const router = useRouter()
  const [showNumericPad, setShowNumericPad] = useState(false)
  const [loginError, setLoginError] = useState("")

  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const { selectedUser, password, setSelectedUser, setPassword, clearPassword } = useAuthStore()
  const loginMutation = useLoginMutation()

  const handleUserSelect = (user) => {
    setSelectedUser(user)
    setShowNumericPad(true)
    setLoginError("")
    clearPassword()
  }

  const handlePasswordComplete = () => {
    if (selectedUser && password.length === 6) {
      setLoginError("")

      loginMutation.mutate(
        { userId: selectedUser.id, password },
        {
          onSuccess: (response) => {
            if (response.success) {
              router.push(routes.MAIN_MENU)
            } else {
              // Handle authentication failure
              setLoginError(response.error || "Contraseña incorrecta")
              clearPassword()
              setShowNumericPad(false)
            }
          },
          onError: (error) => {
            setLoginError("Error de conexión. Intente nuevamente.")
            clearPassword()
            setShowNumericPad(false)
            console.error("Login error:", error)
          },
        },
      )
    }
  }

  const handleQRLogin = () => {
    router.push(routes.LOGIN_QR)
  }

  const handleLogout = () => {
    console.log("Shutting down device...")
  }

  const handleSearch = () => {
    console.log("Search product...")
  }

  const handleCloseNumericPad = () => {
    setShowNumericPad(false)
    clearPassword()
    setLoginError("")
  }

  const contentPadding = width * 0.05
  const passwordMarginBottom = height * 0.04
  const buttonSpacing = height * 0.02
  const iconSize = minDimension * 0.035
  const dotSize = minDimension * 0.018
  const passwordPadding = minDimension * 0.025
  const errorIconSize = minDimension * 0.03
  const errorFontSize = minDimension * 0.025

  return (
    <MainLayout onLogoutPress={handleLogout} onSearchPress={handleSearch}>
      <PageTitleWithLogo title="INICIAR SESIÓN" logoSize="large" />

      <View className="flex-1 items-center justify-center" style={{ padding: contentPadding }}>
        <UserSelectComponent onUserSelect={handleUserSelect} />

        <TouchableOpacity
          onPress={() => selectedUser && setShowNumericPad(true)}
          disabled={!selectedUser}
          className={`w-full border-2 rounded-2xl flex-row items-center ${
            selectedUser ? "bg-white border-gray-300" : "bg-gray-100 border-gray-200"
          }`}
          style={{
            padding: passwordPadding,
            marginBottom: passwordMarginBottom,
          }}
        >
          <Lock size={iconSize} color={selectedUser ? "#6b7280" : "#9ca3af"} />
          <View className="flex-row ml-4 flex-1">
            {[...Array(6)].map((_, index) => (
              <View
                key={index}
                className={`rounded-full mx-1 ${index < password.length ? "bg-green-500" : "bg-gray-300"}`}
                style={{
                  width: dotSize,
                  height: dotSize,
                }}
              />
            ))}
          </View>
        </TouchableOpacity>

        {loginError && (
          <View className="w-full bg-red-50 border border-red-200 rounded-2xl flex-row items-center p-4 mb-4">
            <AlertCircle size={errorIconSize} color="#ef4444" />
            <Text className="text-red-700 ml-3 flex-1" style={{ fontSize: errorFontSize }}>
              {loginError}
            </Text>
          </View>
        )}

        <View className="w-full" style={{ gap: buttonSpacing }}>
          <PrimaryButton
            title="Ingresar"
            onPress={handlePasswordComplete}
            disabled={!selectedUser || password.length !== 6}
            loading={loginMutation.isPending}
            fullWidth
            size="large"
          />

          <PrimaryButton
            title="Ingresar Con QR"
            onPress={handleQRLogin}
            variant="secondary"
            fullWidth
            icon={QrCode}
            size="large"
          />
        </View>
      </View>

      <NumericPadModal
        visible={showNumericPad}
        password={password}
        onClose={handleCloseNumericPad}
        onPasswordChange={setPassword}
        onComplete={handlePasswordComplete}
        loading={loginMutation.isPending}
        error={loginError}
      />
    </MainLayout>
  )
}
