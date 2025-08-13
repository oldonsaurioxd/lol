import { useState } from "react"
import { View, TouchableOpacity, Dimensions } from "react-native"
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

  const { width: rawWidth, height: rawHeight } = Dimensions.get("window")
  const width = rawWidth || 360
  const height = rawHeight || 640
  const minDimension = Math.min(width, height)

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
    console.log("Shutting down device...")
  }

  const handleSearch = () => {
    console.log("Search product...")
  }

  // Safe responsive sizes
  const contentPadding = width * 0.05 || 16
  const passwordMarginBottom = height * 0.04 || 16
  const buttonSpacing = height * 0.02 || 8
  const iconSize = minDimension * 0.035 || 12
  const dotSize = minDimension * 0.018 || 8
  const passwordPadding = minDimension * 0.025 || 10

  return (
    <MainLayout onLogoutPress={handleLogout} onSearchPress={handleSearch}>
      <PageTitleWithLogo title="INICIAR SESIÓN" logoSize="large" />

      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: contentPadding }}>
        <UserSelectComponent onUserSelect={handleUserSelect} />

        <TouchableOpacity
          onPress={() => selectedUser && setShowNumericPad(true)}
          disabled={!selectedUser}
          style={{
            padding: passwordPadding,
            marginBottom: passwordMarginBottom,
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 2,
            borderRadius: 16,
            width: "100%",
            backgroundColor: selectedUser ? "white" : "#f3f4f6",
            borderColor: selectedUser ? "#d1d5db" : "#e5e7eb",
          }}
        >
          <Lock size={iconSize} color={selectedUser ? "#6b7280" : "#9ca3af"} />
          <View style={{ flexDirection: "row", flex: 1, marginLeft: 8 }}>
            {[...Array(6)].map((_, index) => (
              <View
                key={index}
                style={{
                  width: dotSize,
                  height: dotSize,
                  borderRadius: dotSize / 2,
                  marginHorizontal: 2,
                  backgroundColor: index < password.length ? "#22c55e" : "#d1d5db",
                }}
              />
            ))}
          </View>
        </TouchableOpacity>

        <View style={{ width: "100%", gap: buttonSpacing }}>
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
