"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, Modal, Dimensions } from "react-native"
import { X } from "lucide-react-native"

export const ManualCodeInputModal = ({ visible, onClose, onSearch, loading }) => {
  const [code, setCode] = useState("")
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
    if (isMediumScreen) return width * 0.7 // 70% on medium screens
    return Math.min(width * 0.5, 600) // Max 600px on large screens
  }

  const getModalMaxHeight = () => {
    return height * 0.85 // Never exceed 85% of screen height
  }

  // Responsive font sizes
  const titleFontSize = isSmallScreen ? minDimension * 0.038 : Math.min(minDimension * 0.032, 26)
  const codeFontSize = isSmallScreen ? minDimension * 0.032 : Math.min(minDimension * 0.028, 22)
  const buttonFontSize = isSmallScreen ? minDimension * 0.04 : Math.min(minDimension * 0.035, 28)
  const actionButtonFontSize = isSmallScreen ? minDimension * 0.025 : Math.min(minDimension * 0.022, 18)

  // Responsive spacing and sizes
  const padding = isSmallScreen ? minDimension * 0.035 : Math.min(minDimension * 0.025, 20)
  const iconSize = isSmallScreen ? minDimension * 0.035 : Math.min(minDimension * 0.03, 24)
  const buttonSize = isSmallScreen ? minDimension * 0.12 : Math.min(minDimension * 0.08, 80)
  const marginBottom = isSmallScreen ? minDimension * 0.025 : Math.min(minDimension * 0.02, 16)
  const borderRadius = isSmallScreen ? minDimension * 0.03 : Math.min(minDimension * 0.025, 20)
  const codeDisplayHeight = isSmallScreen ? minDimension * 0.1 : Math.min(minDimension * 0.08, 64)
  const minButtonHeight = isSmallScreen ? minDimension * 0.08 : Math.min(minDimension * 0.06, 48)

  const handleKeyPress = (value) => {
    if (value === "⌫") {
      setCode(code.slice(0, -1))
    } else if (value === "✓") {
      if (code.trim().length > 0) {
        handleSearch()
      }
    } else if (code.length < 10) {
      setCode(code + value)
    }
  }

  const handleClose = () => {
    setCode("")
    onClose()
  }

  const handleSearch = () => {
    if (code.trim().length > 0) {
      onSearch(code.trim())
      setCode("")
    }
  }

  return (
    <Modal visible={visible} animationType="fade" presentationStyle="pageSheet" onRequestClose={handleClose}>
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
          {/* Header */}
          <View className="flex-row items-center justify-between" style={{ marginBottom: marginBottom * 1.2 }}>
            <Text
              className="font-bold text-gray-800"
              style={{
                fontSize: titleFontSize,
                lineHeight: titleFontSize * 1.3,
              }}
            >
              Código del Producto
            </Text>
            <TouchableOpacity
              onPress={handleClose}
              style={{
                padding: padding * 0.4,
                minWidth: minDimension * 0.06,
                minHeight: minDimension * 0.06,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: borderRadius * 0.5,
              }}
            >
              <X size={iconSize} color="#6b7280" />
            </TouchableOpacity>
          </View>

          {/* Code display */}
          <View
            className="bg-gray-100 justify-center"
            style={{
              padding: padding * 0.8,
              marginBottom: marginBottom * 1.5,
              minHeight: codeDisplayHeight,
              borderRadius: borderRadius * 0.8,
            }}
          >
            <Text
              className="font-bold text-gray-800 text-center"
              style={{
                fontSize: codeFontSize,
                lineHeight: codeFontSize * 1.3,
              }}
            >
              {code || "Ingrese ID numérico..."}
            </Text>
          </View>

          {/* Numeric keypad */}
          <View style={{ marginBottom: marginBottom * 1.5 }}>
            {numbers.map((row, rowIndex) => (
              <View
                key={rowIndex}
                className="flex-row justify-center"
                style={{
                  marginBottom: marginBottom * 0.6,
                  gap: marginBottom * 0.6,
                }}
              >
                {row.map((number) => (
                  <TouchableOpacity
                    key={number}
                    onPress={() => handleKeyPress(number)}
                    disabled={loading}
                    className={`items-center justify-center ${
                      number === "✓" ? (code.length > 0 ? "bg-green-500" : "bg-gray-300") : "bg-gray-100"
                    }`}
                    style={{
                      width: buttonSize,
                      height: buttonSize,
                      borderRadius: borderRadius * 0.8,
                      minHeight: isSmallScreen ? minDimension * 0.08 : 48,
                    }}
                  >
                    <Text
                      className={`font-bold ${
                        number === "✓" ? (code.length > 0 ? "text-white" : "text-gray-400") : "text-gray-800"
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

          {/* Action buttons */}
          <View className="flex-row" style={{ gap: padding * 0.5 }}>
            <TouchableOpacity
              onPress={handleClose}
              disabled={loading}
              className="flex-1 bg-gray-500"
              style={{
                padding: padding * 0.6,
                borderRadius: borderRadius * 0.8,
                minHeight: minButtonHeight,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text className="text-white font-bold text-center" style={{ fontSize: actionButtonFontSize }}>
                CANCELAR
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSearch}
              disabled={code.trim().length === 0 || loading}
              className={`flex-1 ${code.trim().length > 0 && !loading ? "bg-green-500" : "bg-gray-300"}`}
              style={{
                padding: padding * 0.6,
                borderRadius: borderRadius * 0.8,
                minHeight: minButtonHeight,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text className="text-white font-bold text-center" style={{ fontSize: actionButtonFontSize }}>
                {loading ? "BUSCANDO..." : "BUSCAR"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}
