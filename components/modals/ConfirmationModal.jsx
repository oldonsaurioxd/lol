import { View, Text, TouchableOpacity, Modal, Dimensions } from "react-native"
import { AlertTriangle } from "lucide-react-native"

export const ConfirmationModal = ({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
}) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Fully responsive sizing for all screen sizes
  const isSmallScreen = width < 768
  const isMediumScreen = width >= 768 && width < 1024
  const isLargeScreen = width >= 1024

  // Responsive modal dimensions
  const getModalWidth = () => {
    if (isSmallScreen) return width * 0.9 // 90% on small screens
    if (isMediumScreen) return width * 0.6 // 60% on medium screens
    return Math.min(width * 0.4, 500) // Max 500px on large screens
  }

  const getModalMaxHeight = () => {
    return height * 0.8 // Never exceed 80% of screen height
  }

  // Responsive font sizes
  const titleFontSize = isSmallScreen ? minDimension * 0.04 : Math.min(minDimension * 0.035, 24)
  const messageFontSize = isSmallScreen ? minDimension * 0.028 : Math.min(minDimension * 0.025, 18)
  const buttonFontSize = isSmallScreen ? minDimension * 0.028 : Math.min(minDimension * 0.025, 16)

  // Responsive spacing
  const padding = isSmallScreen ? minDimension * 0.04 : Math.min(minDimension * 0.03, 24)
  const iconSize = isSmallScreen ? minDimension * 0.06 : Math.min(minDimension * 0.05, 40)
  const iconContainerSize = isSmallScreen ? minDimension * 0.1 : Math.min(minDimension * 0.08, 64)
  const marginBottom = isSmallScreen ? minDimension * 0.025 : Math.min(minDimension * 0.02, 16)
  const buttonPadding = isSmallScreen ? minDimension * 0.025 : Math.min(minDimension * 0.02, 16)
  const borderRadius = isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20)
  const minButtonHeight = isSmallScreen ? minDimension * 0.08 : Math.min(minDimension * 0.06, 48)

  return (
    <Modal visible={visible} animationType="fade" presentationStyle="pageSheet" onRequestClose={onCancel}>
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
            maxHeight: getModalMaxHeight(),
            borderRadius: borderRadius,
            padding: padding * 1.2,
          }}
        >
          <View className="items-center" style={{ marginBottom: marginBottom * 1.2 }}>
            <View
              className="bg-yellow-100 rounded-full items-center justify-center"
              style={{
                width: iconContainerSize,
                height: iconContainerSize,
                marginBottom: marginBottom,
              }}
            >
              <AlertTriangle size={iconSize} color="#f59e0b" />
            </View>
            <Text
              className="font-bold text-gray-800 text-center"
              style={{
                fontSize: titleFontSize,
                marginBottom: marginBottom * 0.5,
                lineHeight: titleFontSize * 1.3,
              }}
            >
              {title}
            </Text>
          </View>

          <View
            className="bg-gray-50"
            style={{
              padding: padding * 0.8,
              marginBottom: marginBottom * 1.5,
              borderRadius: borderRadius * 0.6,
            }}
          >
            <Text
              className="text-gray-700 text-center"
              style={{
                fontSize: messageFontSize,
                lineHeight: messageFontSize * 1.4,
              }}
            >
              {message}
            </Text>
          </View>

          <View className="flex-row" style={{ gap: padding * 0.5 }}>
            <TouchableOpacity
              onPress={onCancel}
              className="flex-1 bg-gray-500"
              style={{
                padding: buttonPadding * 1.2,
                borderRadius: borderRadius * 0.8,
                minHeight: minButtonHeight,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text className="text-white font-bold text-center" style={{ fontSize: buttonFontSize }}>
                {cancelText}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onConfirm}
              className="flex-1 bg-red-500"
              style={{
                padding: buttonPadding * 1.2,
                borderRadius: borderRadius * 0.8,
                minHeight: minButtonHeight,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text className="text-white font-bold text-center" style={{ fontSize: buttonFontSize }}>
                {confirmText}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}
