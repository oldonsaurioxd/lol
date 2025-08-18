import { View, Text, TouchableOpacity, Modal, Dimensions } from "react-native"
import { X, AlertCircle } from "lucide-react-native"

export const NumericPadModal = ({ visible, password, onClose, onPasswordChange, onComplete, loading, error }) => {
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
    if (isSmallScreen) return width * 0.95
    if (isMediumScreen) return width * 0.6
    return Math.min(width * 0.4, 500)
  }

  const getModalMaxHeight = () => {
    return height * 0.85
  }

  // Responsive font sizes
  const titleFontSize = isSmallScreen ? minDimension * 0.04 : Math.min(minDimension * 0.032, 26)
  const buttonFontSize = isSmallScreen ? minDimension * 0.05 : Math.min(minDimension * 0.04, 32)
  const dotSize = isSmallScreen ? minDimension * 0.025 : Math.min(minDimension * 0.02, 16)
  const errorFontSize = isSmallScreen ? minDimension * 0.028 : Math.min(minDimension * 0.022, 18)

  // Responsive spacing and sizes
  const padding = isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20)
  const iconSize = isSmallScreen ? minDimension * 0.04 : Math.min(minDimension * 0.032, 26)
  const errorIconSize = isSmallScreen ? minDimension * 0.035 : Math.min(minDimension * 0.028, 22)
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

          {/* Error message */}
          {error && (
            <View
              className="bg-red-50 border border-red-200 rounded-xl flex-row items-center p-3"
              style={{ marginBottom: marginBottom * 1.5 }}
            >
              <AlertCircle size={errorIconSize} color="#ef4444" />
              <Text
                className="text-red-700 ml-2 flex-1"
                style={{
                  fontSize: errorFontSize,
                  lineHeight: errorFontSize * 1.3,
                }}
              >
                {error}
              </Text>
            </View>
          )}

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
              <View
                className="border-4 border-green-500 border-t-transparent rounded-full animate-spin"
                style={{
                  width: minDimension * 0.06,
                  height: minDimension * 0.06,
                  marginBottom: marginBottom * 0.5,
                }}
              />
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
