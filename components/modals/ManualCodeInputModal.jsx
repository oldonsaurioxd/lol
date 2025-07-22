"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, Modal } from "react-native"
import { X } from "lucide-react-native"

export const ManualCodeInputModal = ({ visible, onClose, onSearch, loading }) => {
  const [code, setCode] = useState("")

  const numbers = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["⌫", "0", "✓"],
  ]

  const handleKeyPress = (value) => {
    if (value === "⌫") {
      setCode(code.slice(0, -1))
    } else if (value === "✓") {
      if (code.trim().length > 0) {
        handleSearch()
      }
    } else if (code.length < 10) {
      // Limit to 10 digits for product ID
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
    <Modal visible={visible} transparent={true} animationType="fade" onRequestClose={handleClose}>
      {/* Blurred background */}
      <View className="flex-1 justify-center items-center bg-black/50">
        <View className="bg-white rounded-3xl p-8 mx-6 w-96 max-w-[95%]">
          {/* Header with X button */}
          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-2xl font-bold text-gray-800">Código del Producto</Text>
            <TouchableOpacity onPress={handleClose} className="p-1">
              <X size={24} color="#6b7280" />
            </TouchableOpacity>
          </View>

          {/* Code display */}
          <View className="bg-gray-100 rounded-2xl p-6 mb-6 min-h-[60px] justify-center">
            <Text className="text-2xl font-bold text-gray-800 text-center">{code || "Ingrese ID numérico..."}</Text>
          </View>

          {/* Numeric keypad */}
          <View className="mb-6">
            {numbers.map((row, rowIndex) => (
              <View key={rowIndex} className="flex-row justify-center mb-3">
                {row.map((number) => (
                  <TouchableOpacity
                    key={number}
                    onPress={() => handleKeyPress(number)}
                    disabled={loading}
                    className={`w-20 h-20 rounded-2xl items-center justify-center mx-2 ${
                      number === "✓" ? (code.length > 0 ? "bg-green-500" : "bg-gray-300") : "bg-gray-100"
                    }`}
                  >
                    <Text
                      className={`text-2xl font-bold ${
                        number === "✓" ? (code.length > 0 ? "text-white" : "text-gray-400") : "text-gray-800"
                      }`}
                    >
                      {number}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>

          {/* Action buttons */}
          <View className="flex-row space-x-4">
            <TouchableOpacity onPress={handleClose} disabled={loading} className="flex-1 bg-gray-500 p-4 rounded-2xl">
              <Text className="text-white font-bold text-center text-lg">CANCELAR</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSearch}
              disabled={code.trim().length === 0 || loading}
              className={`flex-1 p-4 rounded-2xl ${code.trim().length > 0 && !loading ? "bg-green-500" : "bg-gray-300"}`}
            >
              <Text className="text-white font-bold text-center text-lg">{loading ? "BUSCANDO..." : "BUSCAR"}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}
