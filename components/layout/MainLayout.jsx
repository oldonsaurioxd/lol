import { SafeAreaView, StatusBar, View, TouchableOpacity, Text } from "react-native"
import { ArrowLeft, RotateCcw, Power, Search } from "lucide-react-native"

export const MainLayout = ({
  children,
  title,
  subtitle,
  showBackButton = false,
  showSyncButton = false,
  showLogoutButton = false,
  onBackPress,
  onSyncPress,
  onLogoutPress,
  onSearchPress,
}) => {
  return (
    <SafeAreaView className="flex-1 bg-green-500" style={{ padding: 8 }}>
      <StatusBar barStyle="light-content" backgroundColor="#22c55e" />

      {/* Green border area with buttons */}
      <View className="flex-1">
        {/* Top buttons */}
        <View className="flex-row justify-between items-center p-4">
          {/* Top Left - Back button */}
          <View className="w-32">
            {showBackButton && (
              <TouchableOpacity onPress={onBackPress} className="flex-row items-center">
                <ArrowLeft size={20} color="white" />
                <Text className="text-white font-bold text-sm ml-2">VOLVER</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Top Right - Sync or Logout button (mutually exclusive) */}
          <View className="w-40 items-end">
            {showSyncButton && (
              <TouchableOpacity onPress={onSyncPress} className="flex-row items-center">
                <RotateCcw size={20} color="white" />
                <Text className="text-white font-bold text-sm ml-2">SINCRONIZAR</Text>
              </TouchableOpacity>
            )}
            {showLogoutButton && !showSyncButton && (
              <TouchableOpacity onPress={onLogoutPress} className="flex-row items-center">
                <Power size={20} color="white" />
                <Text className="text-white font-bold text-sm ml-2">CERRAR SESIÓN</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* White content box with shadow */}
        <View className="flex-1 bg-white rounded-2xl shadow-lg mx-2 mb-2">
          {/* Title section */}
          {(title || subtitle) && (
            <View className="items-center p-4 border-b border-gray-200">
              {title && <Text className="text-2xl font-bold text-gray-800">{title}</Text>}
              {subtitle && <Text className="text-base text-gray-600 mt-1 text-center">{subtitle}</Text>}
            </View>
          )}

          {children}
        </View>

        {/* Bottom buttons */}
        <View className="flex-row justify-between items-center p-4">
          {/* Bottom Left - Power button */}
          <TouchableOpacity onPress={onLogoutPress} className="flex-row items-center">
            <Power size={20} color="white" />
            <Text className="text-white font-bold text-sm ml-2">APAGAR</Text>
          </TouchableOpacity>

          {/* Bottom Right - Search button */}
          <TouchableOpacity onPress={onSearchPress} className="flex-row items-center">
            <Search size={20} color="white" />
            <Text className="text-white font-bold text-sm ml-2">CONSULTAR PRODUCTO</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}
