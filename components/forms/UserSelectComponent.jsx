"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, Dimensions } from "react-native"
import { User, ChevronDown } from "lucide-react-native"
import { UserSelectModal } from "../modals/UserSelectModal"
import { useUsersQuery } from "../../presentation/auth/useAuthQueries"
import { useAuthStore } from "../../presentation/auth/context/useAuthStore"

export const UserSelectComponent = ({ onUserSelect }) => {
  const [showModal, setShowModal] = useState(false)
  const { selectedUser } = useAuthStore()
  const { data: users = [], isLoading: usersLoading } = useUsersQuery()

  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Calculate responsive sizes
  const iconSize = minDimension * 0.035 // 3.5% of smallest dimension
  const fontSize = minDimension * 0.032 // 3.2% of smallest dimension
  const padding = minDimension * 0.025 // 2.5% of smallest dimension
  const marginBottom = height * 0.03 // 3% of screen height

  const handleUserSelect = (user) => {
    onUserSelect(user)
    setShowModal(false)
  }

  return (
    <>
      <TouchableOpacity
        onPress={() => setShowModal(true)}
        className="w-full bg-white border-2 border-gray-300 rounded-2xl flex-row items-center justify-between"
        style={{
          padding,
          marginBottom,
        }}
      >
        <View className="flex-row items-center flex-1">
          <User size={iconSize} color="#6b7280" />
          <Text className="text-gray-700 ml-4" style={{ fontSize }}>
            {selectedUser ? selectedUser.name : "Seleccionar Usuario"}
          </Text>
        </View>
        <ChevronDown size={iconSize} color="#6b7280" />
      </TouchableOpacity>

      <UserSelectModal
        visible={showModal}
        users={users}
        onClose={() => setShowModal(false)}
        onUserSelect={handleUserSelect}
        loading={usersLoading}
      />
    </>
  )
}
