import { View, Text, TouchableOpacity, Modal, ScrollView, Dimensions } from "react-native"
import { User, X, Wifi, RotateCcw } from "lucide-react-native"

export const UserSelectModal = ({ visible, users, onClose, onUserSelect, loading, error, onRetry }) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Fully responsive sizing for all screen sizes
  const isSmallScreen = width < 768
  const isMediumScreen = width >= 768 && width < 1024
  const isLargeScreen = width >= 1024

  // Responsive modal dimensions
  const getModalWidth = () => {
    if (isSmallScreen) return width * 0.95
    if (isMediumScreen) return width * 0.65
    return Math.min(width * 0.45, 550)
  }

  const getModalHeight = () => {
    if (isSmallScreen) return height * 0.75
    if (isMediumScreen) return height * 0.65
    return Math.min(height * 0.6, 600)
  }

  // Responsive font sizes
  const titleFontSize = isSmallScreen ? minDimension * 0.045 : Math.min(minDimension * 0.035, 28)
  const itemFontSize = isSmallScreen ? minDimension * 0.035 : Math.min(minDimension * 0.028, 22)
  const subtitleFontSize = isSmallScreen ? minDimension * 0.028 : Math.min(minDimension * 0.022, 18)
  const errorFontSize = isSmallScreen ? minDimension * 0.032 : Math.min(minDimension * 0.025, 20)
  const buttonFontSize = isSmallScreen ? minDimension * 0.028 : Math.min(minDimension * 0.022, 18)

  // Responsive spacing and sizes
  const padding = isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20)
  const iconSize = isSmallScreen ? minDimension * 0.04 : Math.min(minDimension * 0.032, 26)
  const userIconSize = isSmallScreen ? minDimension * 0.045 : Math.min(minDimension * 0.035, 28)
  const userIconContainerSize = isSmallScreen ? minDimension * 0.09 : Math.min(minDimension * 0.07, 56)
  const errorIconSize = isSmallScreen ? minDimension * 0.06 : Math.min(minDimension * 0.05, 40)
  const errorIconContainerSize = isSmallScreen ? minDimension * 0.12 : Math.min(minDimension * 0.1, 80)
  const marginBottom = isSmallScreen ? height * 0.025 : Math.min(height * 0.02, 16)
  const borderRadius = isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20)
  const minItemHeight = isSmallScreen ? minDimension * 0.12 : Math.min(minDimension * 0.08, 64)
  const minButtonHeight = isSmallScreen ? minDimension * 0.08 : Math.min(minDimension * 0.06, 48)

  if (!visible) return null

  console.log("🎭 UserSelectModal rendered with:", {
    visible,
    usersCount: users?.length || 0,
    loading,
    error,
  })

  return (
    <Modal visible={visible} animationType="fade" presentationStyle="pageSheet" onRequestClose={onClose}>
      {/* Full screen darker background */}
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.8)",
          justifyContent: "center",
          alignItems: "center",
          padding: padding,
        }}
      >
        {/* Responsive centered modal content */}
        <View
          className="bg-white shadow-2xl"
          style={{
            width: getModalWidth(),
            height: getModalHeight(),
            borderRadius: borderRadius,
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <View className="bg-gray-50 border-b border-gray-200" style={{ padding: padding * 1.2 }}>
            <View className="flex-row items-center justify-between">
              <Text
                className="font-bold text-gray-800"
                style={{
                  fontSize: titleFontSize,
                  lineHeight: titleFontSize * 1.3,
                }}
              >
                Seleccionar Usuario
              </Text>
              <TouchableOpacity
                onPress={onClose}
                style={{
                  padding: padding * 0.4,
                  minWidth: isSmallScreen ? minDimension * 0.07 : 44,
                  minHeight: isSmallScreen ? minDimension * 0.07 : 44,
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: borderRadius * 0.5,
                }}
              >
                <X size={iconSize} color="#6b7280" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Content */}
          <View className="flex-1" style={{ padding: padding * 1.2 }}>
            {/* Loading State */}
            {loading && (
              <View className="flex-1 items-center justify-center">
                <View
                  className="border-4 border-green-500 border-t-transparent rounded-full animate-spin"
                  style={{
                    width: errorIconContainerSize,
                    height: errorIconContainerSize,
                    marginBottom: marginBottom * 1.5,
                  }}
                />
                <Text
                  className="text-gray-600 text-center"
                  style={{
                    fontSize: itemFontSize,
                    lineHeight: itemFontSize * 1.3,
                  }}
                >
                  Cargando usuarios...
                </Text>
              </View>
            )}

            {/* Error State */}
            {!loading && error && (
              <View className="flex-1 items-center justify-center">
                <View
                  className="bg-red-100 rounded-full items-center justify-center"
                  style={{
                    width: errorIconContainerSize,
                    height: errorIconContainerSize,
                    marginBottom: marginBottom * 1.5,
                  }}
                >
                  <Wifi size={errorIconSize} color="#ef4444" />
                </View>
                <Text
                  className="text-gray-800 font-bold text-center"
                  style={{
                    fontSize: errorFontSize,
                    lineHeight: errorFontSize * 1.3,
                    marginBottom: marginBottom,
                  }}
                >
                  Error de Conexión
                </Text>
                <Text
                  className="text-gray-600 text-center"
                  style={{
                    fontSize: subtitleFontSize,
                    lineHeight: subtitleFontSize * 1.4,
                    marginBottom: marginBottom * 2,
                  }}
                >
                  Revise su conexión a internet
                </Text>
                <TouchableOpacity
                  onPress={onRetry}
                  className="bg-green-500 flex-row items-center justify-center"
                  style={{
                    padding: padding * 0.8,
                    borderRadius: borderRadius * 0.8,
                    minHeight: minButtonHeight,
                    minWidth: getModalWidth() * 0.4,
                  }}
                >
                  <RotateCcw size={iconSize} color="white" />
                  <Text
                    className="text-white font-bold ml-2"
                    style={{
                      fontSize: buttonFontSize,
                      lineHeight: buttonFontSize * 1.2,
                    }}
                  >
                    REINTENTAR
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Users List */}
            {!loading && !error && users && users.length > 0 && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{ gap: marginBottom }}>
                  {users.map((user) => (
                    <TouchableOpacity
                      key={user.id}
                      onPress={() => onUserSelect(user)}
                      className="bg-gray-50 rounded-2xl flex-row items-center"
                      style={{
                        padding: padding * 1.2,
                        minHeight: minItemHeight,
                      }}
                    >
                      <View
                        className="bg-green-100 rounded-full items-center justify-center mr-4"
                        style={{
                          width: userIconContainerSize,
                          height: userIconContainerSize,
                        }}
                      >
                        <User size={userIconSize} color="#22c55e" />
                      </View>
                      <View className="flex-1">
                        <Text
                          className="font-bold text-gray-800"
                          style={{
                            fontSize: itemFontSize,
                            lineHeight: itemFontSize * 1.3,
                          }}
                        >
                          {user.name}
                        </Text>
                        <Text
                          className="text-gray-600"
                          style={{
                            fontSize: subtitleFontSize,
                            lineHeight: subtitleFontSize * 1.3,
                          }}
                        >
                          {user.role}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            )}

            {/* No Users State */}
            {!loading && !error && (!users || users.length === 0) && (
              <View className="flex-1 items-center justify-center">
                <View
                  className="bg-yellow-100 rounded-full items-center justify-center"
                  style={{
                    width: errorIconContainerSize,
                    height: errorIconContainerSize,
                    marginBottom: marginBottom * 1.5,
                  }}
                >
                  <User size={errorIconSize} color="#f59e0b" />
                </View>
                <Text
                  className="text-gray-800 font-bold text-center"
                  style={{
                    fontSize: errorFontSize,
                    lineHeight: errorFontSize * 1.3,
                    marginBottom: marginBottom,
                  }}
                >
                  No hay usuarios disponibles
                </Text>
                <TouchableOpacity
                  onPress={onRetry}
                  className="bg-green-500 flex-row items-center justify-center"
                  style={{
                    padding: padding * 0.8,
                    borderRadius: borderRadius * 0.8,
                    minHeight: minButtonHeight,
                    minWidth: getModalWidth() * 0.4,
                  }}
                >
                  <RotateCcw size={iconSize} color="white" />
                  <Text
                    className="text-white font-bold ml-2"
                    style={{
                      fontSize: buttonFontSize,
                      lineHeight: buttonFontSize * 1.2,
                    }}
                  >
                    REINTENTAR
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  )
}
