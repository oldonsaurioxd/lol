"use client"

import { SafeAreaView, StatusBar, View, TouchableOpacity, Text, Dimensions } from "react-native"
import { ArrowLeft, RotateCcw, Power, Search, LogOut } from "lucide-react-native"
import { useRouter } from "expo-router"
import { useAuthStore } from "../../presentation/auth/context/useAuthStore"
import { routes } from "../../constants/routes"
import { colors } from "../../constants/colors"

export const MainLayout = ({
  children,
  title,
  subtitle,
  showBackButton = false,
  showSyncButton = false,
  showLogoutButton = false,
  showSearchButton = true,
  onBackPress,
  onSyncPress,
  onSearchPress,
}) => {
  const router = useRouter()
  const { logout } = useAuthStore()
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Calculate responsive sizes
  const iconSize = minDimension * 0.025 // 2.5% of smallest dimension
  const fontSize = minDimension * 0.018 // 1.8% of smallest dimension
  const padding = Math.min(width * 0.02, height * 0.025) // 2% of width or 2.5% of height, whichever is smaller
  const borderPadding = Math.min(width * 0.008, height * 0.01) // Border padding
  const titleFontSize = minDimension * 0.035 // 3.5% for titles
  const subtitleFontSize = minDimension * 0.022 // 2.2% for subtitles

  // Handle logout - logs out and goes to login
  const handleLogout = () => {
    console.log("🚪 Logging out user...")
    logout()
    router.push(routes.LOGIN)
  }

  // Handle power off - logs out and goes to power off screen
  const handlePowerOff = () => {
    console.log("🔌 Navigating to power off screen...")
    router.push(routes.POWER_OFF)
  }

  // Handle search - goes to consult scan
  const handleSearch = () => {
    console.log("🔍 Navigating to product search...")
    if (onSearchPress) {
      onSearchPress()
    } else {
      router.push(routes.CONSULT_SCAN)
    }
  }

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.brand.green, padding: borderPadding }}>
      <StatusBar barStyle="light-content" backgroundColor={colors.brand.green} />

      {/* Green border area with buttons */}
      <View className="flex-1">
        {/* Top buttons */}
        <View className="flex-row justify-between items-center" style={{ padding }}>
          {/* Top Left - Back button */}
          <View style={{ width: width * 0.25 }}>
            {showBackButton && (
              <TouchableOpacity onPress={onBackPress} className="flex-row items-center">
                <ArrowLeft size={iconSize} color="white" />
                <Text className="text-white font-bold ml-2" style={{ fontSize }}>
                  VOLVER
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Top Right - Sync or Logout button */}
          <View style={{ width: width * 0.3 }} className="items-end">
            {showSyncButton && (
              <TouchableOpacity onPress={onSyncPress} className="flex-row items-center">
                <RotateCcw size={iconSize} color="white" />
                <Text className="text-white font-bold ml-2" style={{ fontSize }}>
                  SINCRONIZAR
                </Text>
              </TouchableOpacity>
            )}
            {showLogoutButton && !showSyncButton && (
              <TouchableOpacity onPress={handleLogout} className="flex-row items-center">
                <LogOut size={iconSize} color="white" />
                <Text className="text-white font-bold ml-2" style={{ fontSize }}>
                  CERRAR SESIÓN
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* White content box with shadow */}
        <View
          className="flex-1 bg-white rounded-2xl shadow-lg"
          style={{
            marginHorizontal: borderPadding * 2,
            marginBottom: borderPadding,
          }}
        >
          {/* Title section */}
          {(title || subtitle) && (
            <View className="items-center border-b border-gray-200" style={{ padding }}>
              {title && (
                <Text className="font-bold text-gray-800" style={{ fontSize: titleFontSize }}>
                  {title}
                </Text>
              )}
              {subtitle && (
                <Text
                  className="text-gray-600 text-center"
                  style={{
                    fontSize: subtitleFontSize,
                    marginTop: height * 0.005,
                  }}
                >
                  {subtitle}
                </Text>
              )}
            </View>
          )}

          {children}
        </View>

        {/* Bottom buttons */}
        <View className="flex-row justify-between items-center" style={{ padding }}>
          {/* Bottom Left - Power button */}
          <TouchableOpacity onPress={handlePowerOff} className="flex-row items-center">
            <Power size={iconSize} color="white" />
            <Text className="text-white font-bold ml-2" style={{ fontSize }}>
              APAGAR
            </Text>
          </TouchableOpacity>

          {/* Bottom Right - Search button */}
          {showSearchButton && (
            <TouchableOpacity onPress={handleSearch} className="flex-row items-center">
              <Search size={iconSize} color="white" />
              <Text className="text-white font-bold ml-2" style={{ fontSize }}>
                CONSULTAR PRODUCTO
              </Text>
            </TouchableOpacity>
          )}

        </View>
      </View>
    </SafeAreaView>
  )
}
