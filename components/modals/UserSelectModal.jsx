import { View, Text, TouchableOpacity, Modal, ScrollView, Dimensions } from "react-native"
import { User, X } from "lucide-react-native"

export const UserSelectModal = ({ visible, users, onClose, onUserSelect, loading }) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Fully responsive sizing for all screen sizes
  const isSmallScreen = width < 768
  const isMediumScreen = width >= 768 && width < 1024
  const isLargeScreen = width >= 1024

  // Responsive modal dimensions
  const getModalWidth = () => {
    if (isSmallScreen) return width * 0.95 // 95% on small screens
    if (isMediumScreen) return width * 0.65 // 65% on medium screens
    return Math.min(width * 0.45, 550) // Max 550px on large screens
  }

  const getModalHeight = () => {
    if (isSmallScreen) return height * 0.75 // 75% on small screens
    if (isMediumScreen) return height * 0.65 // 65% on medium screens
    return Math.min(height * 0.6, 600) // Max 600px on large screens
  }

  // Responsive font sizes
  const titleFontSize = isSmallScreen ? minDimension * 0.045 : Math.min(minDimension * 0.035, 28)
  const itemFontSize = isSmallScreen ? minDimension * 0.035 : Math.min(minDimension * 0.028, 22)
  const subtitleFontSize = isSmallScreen ? minDimension * 0.028 : Math.min(minDimension * 0.022, 18)

  // Responsive spacing and sizes
  const padding = isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20)
  const iconSize = isSmallScreen ? minDimension * 0.04 : Math.min(minDimension * 0.032, 26)
  const userIconSize = isSmallScreen ? minDimension * 0.045 : Math.min(minDimension * 0.035, 28)
  const userIconContainerSize = isSmallScreen ? minDimension * 0.09 : Math.min(minDimension * 0.07, 56)
  const marginBottom = isSmallScreen ? height * 0.025 : Math.min(height * 0.02, 16)
  const borderRadius = isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20)
  const minItemHeight = isSmallScreen ? minDimension * 0.12 : Math.min(minDimension * 0.08, 64)

  return (
    <Modal visible={visible} animationType="fade" presentationStyle="pageSheet" onRequestClose={onClose}>
      {/* Full screen darker background */}
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.8)", // Darker background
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
            {loading ? (
              <View className="flex-1 items-center justify-center">
                <Text
                  className="text-gray-600"
                  style={{
                    fontSize: itemFontSize,
                    lineHeight: itemFontSize * 1.3,
                  }}
                >
                  Cargando usuarios...
                </Text>
              </View>
            ) : (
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
          </View>
        </View>
      </View>
    </Modal>
  )
}
