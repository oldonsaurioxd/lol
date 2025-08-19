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

  const {
    data: users = [],
    isLoading: usersLoading,
    error: usersError,
    refetch: refetchUsers,
    isRefetching,
    isError,
  } = useUsersQuery(showModal)

  const { width, height } = Dimensions.get("window")
  const minDimension = Math.min(width, height)

  // Calculate responsive sizes
  const iconSize = minDimension * 0.035
  const fontSize = minDimension * 0.032
  const padding = minDimension * 0.025
  const marginBottom = height * 0.03

  const handleOpenModal = () => {
    console.log("📱 Opening user modal")
    setShowModal(true)
  }

  const handleCloseModal = () => {
    console.log("📱 Closing user modal")
    setShowModal(false)
  }

  const handleUserSelect = (user) => {
    console.log("👤 User selected:", user.name)
    onUserSelect(user)
    handleCloseModal()
  }

  const handleRetry = () => {
    console.log("🔄 Retrying user fetch")
    refetchUsers()
  }

  // Determine if we have an error state
  const hasError = isError || usersError
  const errorMessage = usersError?.message || "Error de conexión"

  console.log("UserSelectComponent state:", {
    usersLoading,
    isRefetching,
    hasError,
    errorMessage,
    usersCount: users?.length || 0,
  })

  return (
    <>
      <TouchableOpacity
        onPress={handleOpenModal}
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
        users={users || []}
        onClose={handleCloseModal}
        onUserSelect={handleUserSelect}
        loading={usersLoading || isRefetching}
        error={hasError ? errorMessage : null}
        onRetry={handleRetry}
      />
    </>
  )
}
