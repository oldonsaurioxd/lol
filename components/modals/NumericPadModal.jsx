import { View, Text, TouchableOpacity, Modal, Dimensions } from "react-native"
import { X } from "lucide-react-native"

export const NumericPadModal = ({ visible, password, onClose, onPasswordChange, onComplete, loading }) => {
  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  const numbers = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["⌫", "0", "✓"],
  ]

  // Fully responsive sizing for all screen sizes
  const isSmallScreen = width < 768
  const isMediumScreen = width >= 768 && width < 1024
  const isLargeScreen = width >= 1024

  // Responsive modal dimensions
  const getModalWidth = () => {
    if (isSmallScreen) return width * 0.95 // 95% on small screens
    if (isMediumScreen) return width * 0.6 // 60% on medium screens
    return Math.min(width * 0.4, 500) // Max 500px on large screens
  }

  const getModalMaxHeight = () => {
    return height * 0.85 // Never exceed 85% of screen height
  }

  // Responsive font sizes
  const titleFontSize = isSmallScreen ? minDimension * 0.04 : Math.min(minDimension * 0.032, 26)
  const buttonFontSize = isSmallScreen ? minDimension * 0.05 : Math.min(minDimension * 0.04, 32)
  const dotSize = isSmallScreen ? minDimension * 0.025 : Math.min(minDimension * 0.02, 16)

  // Responsive spacing and sizes
  const padding = isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20)
  const iconSize = isSmallScreen ? minDimension * 0.04 : Math.min(minDimension * 0.032, 26)
  const buttonSize = isSmallScreen ? minDimension * 0.12 : Math.min(minDimension * 0.08, 80)
  const spacing = isSmallScreen ? minDimension * 0.02 : Math.min(minDimension * 0.015, 12)
  const marginBottom = isSmallScreen ? height * 0.025 : Math.min(height * 0.02, 16)
  const borderRadius = isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20)
  const minButtonHeight = isSmallScreen ? minDimension * 0.08 : Math.min(minDimension * 0.06, 48)

  const handleNumberPress = (value) => {
    if (value === "⌫") {
      onPasswordChange(password.slice(0, -1))
    } else if (value === "✓") {
      if (password.length === 6) {
        onComplete()
      }
    } else if (password.length < 6) {
      onPasswordChange(password + value)
    }
  }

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
            maxHeight: getModalMaxHeight(),
            borderRadius: borderRadius,
            padding: padding * 1.5,
          }}
        >
          {/* Header */}
          <View className="flex-row items-center justify-between" style={{ marginBottom: marginBottom * 1.5 }}>
            <Text
              className="font-semibold"
              style={{
                fontSize: titleFontSize,
                lineHeight: titleFontSize * 1.3,
              }}
            >
              Ingrese su contraseña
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

          {/* Password dots display */}
          <View className="flex-row justify-center" style={{ marginBottom: marginBottom * 2 }}>
            {[...Array(6)].map((_, index) => (
              <View
                key={index}
                className={`rounded-full mx-2 ${index < password.length ? "bg-green-500" : "bg-gray-300"}`}
                style={{
                  width: dotSize,
                  height: dotSize,
                }}
              />
            ))}
          </View>

          {/* Number pad */}
          <View style={{ marginBottom: marginBottom * 1.5 }}>
            {numbers.map((row, rowIndex) => (
              <View
                key={rowIndex}
                className="flex-row justify-center"
                style={{
                  marginBottom: spacing,
                  gap: spacing,
                }}
              >
                {row.map((number) => (
                  <TouchableOpacity
                    key={number}
                    onPress={() => handleNumberPress(number)}
                    disabled={loading}
                    className={`rounded-2xl items-center justify-center ${
                      number === "✓" ? (password.length === 6 ? "bg-green-500" : "bg-gray-300") : "bg-gray-100"
                    }`}
                    style={{
                      width: buttonSize,
                      height: buttonSize,
                      minHeight: minButtonHeight,
                    }}
                  >
                    <Text
                      className={`font-bold ${
                        number === "✓" ? (password.length === 6 ? "text-white" : "text-gray-400") : "text-gray-800"
                      }`}
                      style={{ fontSize: buttonFontSize }}
                    >
                      {number}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>

          {loading && (
            <View className="items-center" style={{ paddingVertical: marginBottom }}>
              <Text
                className="text-gray-600"
                style={{
                  fontSize: titleFontSize * 0.8,
                  lineHeight: titleFontSize * 1.2,
                }}
              >
                Verificando...
              </Text>
            </View>
          )}
        </View>
      </View>
    </Modal>
  )
}
