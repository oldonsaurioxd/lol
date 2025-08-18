"use client"

import { useMemo } from "react"
import { View, Text, TouchableOpacity, Modal, ScrollView, Dimensions } from "react-native"
import { User, X, Wifi, RotateCcw } from "lucide-react-native"

export const UserSelectModal = ({ visible, users, onClose, onUserSelect, loading, error, onRetry }) => {
  // Memoize dimensions and responsive calculations
  const layout = useMemo(() => {
    const { width, height } = Dimensions.get("window")
    const minDimension = Math.min(width, height)
    const isSmallScreen = width < 768

    const modalWidth = isSmallScreen ? width * 0.95 : Math.min(width * 0.5, 600)
    const modalHeight = isSmallScreen ? height * 0.75 : Math.min(height * 0.65, 650)

    return {
      modalWidth,
      modalHeight,
      isSmallScreen,
      // Font sizes
      titleFontSize: isSmallScreen ? minDimension * 0.045 : Math.min(minDimension * 0.035, 28),
      itemFontSize: isSmallScreen ? minDimension * 0.035 : Math.min(minDimension * 0.028, 22),
      subtitleFontSize: isSmallScreen ? minDimension * 0.028 : Math.min(minDimension * 0.022, 18),
      errorFontSize: isSmallScreen ? minDimension * 0.032 : Math.min(minDimension * 0.025, 20),
      buttonFontSize: isSmallScreen ? minDimension * 0.028 : Math.min(minDimension * 0.022, 18),
      // Spacing and sizes
      padding: isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20),
      iconSize: isSmallScreen ? minDimension * 0.04 : Math.min(minDimension * 0.032, 26),
      userIconSize: isSmallScreen ? minDimension * 0.045 : Math.min(minDimension * 0.035, 28),
      userIconContainerSize: isSmallScreen ? minDimension * 0.09 : Math.min(minDimension * 0.07, 56),
      errorIconSize: isSmallScreen ? minDimension * 0.06 : Math.min(minDimension * 0.05, 40),
      errorIconContainerSize: isSmallScreen ? minDimension * 0.12 : Math.min(minDimension * 0.1, 80),
      marginBottom: isSmallScreen ? height * 0.025 : Math.min(height * 0.02, 16),
      borderRadius: isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20),
      minItemHeight: isSmallScreen ? minDimension * 0.12 : Math.min(minDimension * 0.08, 64),
      minButtonHeight: isSmallScreen ? minDimension * 0.08 : Math.min(minDimension * 0.06, 48),
    }
  }, [])

  // Early return for performance
  if (!visible) return null

  console.log("🎭 UserSelectModal:", { visible, loading, hasError: !!error, usersCount: users?.length || 0 })

  return (
    <Modal visible={visible} animationType="fade" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.8)",
          justifyContent: "center",
          alignItems: "center",
          padding: layout.padding,
        }}
      >
        <View
          className="bg-white shadow-2xl"
          style={{
            width: layout.modalWidth,
            height: layout.modalHeight,
            borderRadius: layout.borderRadius,
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <View className="bg-gray-50 border-b border-gray-200" style={{ padding: layout.padding * 1.2 }}>
            <View className="flex-row items-center justify-between">
              <Text
                className="font-bold text-gray-800"
                style={{
                  fontSize: layout.titleFontSize,
                  lineHeight: layout.titleFontSize * 1.3,
                }}
              >
                Seleccionar Usuario
              </Text>
              <TouchableOpacity
                onPress={onClose}
                style={{
                  padding: layout.padding * 0.4,
                  minWidth: 44,
                  minHeight: 44,
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: layout.borderRadius * 0.5,
                }}
              >
                <X size={layout.iconSize} color="#6b7280" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Content */}
          <View className="flex-1" style={{ padding: layout.padding * 1.2 }}>
            {/* Loading State */}
            {loading && (
              <View className="flex-1 items-center justify-center">
                <View
                  className="border-4 border-green-500 border-t-transparent rounded-full animate-spin"
                  style={{
                    width: layout.errorIconContainerSize * 0.8,
                    height: layout.errorIconContainerSize * 0.8,
                    marginBottom: layout.marginBottom * 1.5,
                  }}
                />
                <Text
                  className="text-gray-800 font-bold text-center"
                  style={{
                    fontSize: layout.errorFontSize,
                    lineHeight: layout.errorFontSize * 1.3,
                    marginBottom: layout.marginBottom * 0.5,
                  }}
                >
                  Cargando usuarios...
                </Text>
                <Text
                  className="text-gray-600 text-center"
                  style={{
                    fontSize: layout.subtitleFontSize,
                    lineHeight: layout.subtitleFontSize * 1.4,
                  }}
                >
                  Conectando con el servidor
                </Text>
              </View>
            )}

            {/* Error State */}
            {!loading && error && (
              <View className="flex-1 items-center justify-center">
                <View
                  className="bg-red-100 rounded-full items-center justify-center"
                  style={{
                    width: layout.errorIconContainerSize,
                    height: layout.errorIconContainerSize,
                    marginBottom: layout.marginBottom * 1.5,
                  }}
                >
                  <Wifi size={layout.errorIconSize} color="#ef4444" />
                </View>
                <Text
                  className="text-gray-800 font-bold text-center"
                  style={{
                    fontSize: layout.errorFontSize,
                    lineHeight: layout.errorFontSize * 1.3,
                    marginBottom: layout.marginBottom * 0.5,
                  }}
                >
                  Error de Conexión
                </Text>
                <Text
                  className="text-gray-600 text-center"
                  style={{
                    fontSize: layout.subtitleFontSize,
                    lineHeight: layout.subtitleFontSize * 1.4,
                    marginBottom: layout.marginBottom,
                  }}
                >
                  No se pudo conectar al servidor
                </Text>
                <Text
                  className="text-gray-500 text-center"
                  style={{
                    fontSize: layout.subtitleFontSize * 0.9,
                    lineHeight: layout.subtitleFontSize * 1.3,
                    marginBottom: layout.marginBottom * 2,
                  }}
                >
                  Verifique su conexión a internet
                </Text>

                <TouchableOpacity
                  onPress={onRetry}
                  className="bg-green-500 flex-row items-center justify-center"
                  style={{
                    padding: layout.padding * 0.8,
                    borderRadius: layout.borderRadius * 0.8,
                    minHeight: layout.minButtonHeight,
                    minWidth: layout.modalWidth * 0.5,
                  }}
                >
                  <RotateCcw size={layout.iconSize} color="white" />
                  <Text
                    className="text-white font-bold ml-2"
                    style={{
                      fontSize: layout.buttonFontSize,
                      lineHeight: layout.buttonFontSize * 1.2,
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
                <View style={{ gap: layout.marginBottom }}>
                  {users.map((user) => (
                    <TouchableOpacity
                      key={user.id}
                      onPress={() => onUserSelect(user)}
                      className="bg-gray-50 rounded-2xl flex-row items-center"
                      style={{
                        padding: layout.padding * 1.2,
                        minHeight: layout.minItemHeight,
                      }}
                    >
                      <View
                        className="bg-green-100 rounded-full items-center justify-center mr-4"
                        style={{
                          width: layout.userIconContainerSize,
                          height: layout.userIconContainerSize,
                        }}
                      >
                        <User size={layout.userIconSize} color="#22c55e" />
                      </View>
                      <View className="flex-1">
                        <Text
                          className="font-bold text-gray-800"
                          style={{
                            fontSize: layout.itemFontSize,
                            lineHeight: layout.itemFontSize * 1.3,
                          }}
                        >
                          {user.name}
                        </Text>
                        <Text
                          className="text-gray-600"
                          style={{
                            fontSize: layout.subtitleFontSize,
                            lineHeight: layout.subtitleFontSize * 1.3,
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
                    width: layout.errorIconContainerSize,
                    height: layout.errorIconContainerSize,
                    marginBottom: layout.marginBottom * 1.5,
                  }}
                >
                  <User size={layout.errorIconSize} color="#f59e0b" />
                </View>
                <Text
                  className="text-gray-800 font-bold text-center"
                  style={{
                    fontSize: layout.errorFontSize,
                    lineHeight: layout.errorFontSize * 1.3,
                    marginBottom: layout.marginBottom,
                  }}
                >
                  No hay usuarios disponibles
                </Text>
                <Text
                  className="text-gray-600 text-center"
                  style={{
                    fontSize: layout.subtitleFontSize,
                    lineHeight: layout.subtitleFontSize * 1.4,
                    marginBottom: layout.marginBottom * 2,
                  }}
                >
                  No se encontraron usuarios en el sistema
                </Text>
                <TouchableOpacity
                  onPress={onRetry}
                  className="bg-green-500 flex-row items-center justify-center"
                  style={{
                    padding: layout.padding * 0.8,
                    borderRadius: layout.borderRadius * 0.8,
                    minHeight: layout.minButtonHeight,
                    minWidth: layout.modalWidth * 0.4,
                  }}
                >
                  <RotateCcw size={layout.iconSize} color="white" />
                  <Text
                    className="text-white font-bold ml-2"
                    style={{
                      fontSize: layout.buttonFontSize,
                      lineHeight: layout.buttonFontSize * 1.2,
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
