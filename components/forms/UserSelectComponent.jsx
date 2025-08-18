"use client"

import { useState, useMemo } from "react"
import { View, Text, TouchableOpacity, Dimensions } from "react-native"
import { User, ChevronDown } from "lucide-react-native"
import { UserSelectModal } from "../modals/UserSelectModal"
import { useUsersQuery } from "../../presentation/auth/useAuthQueries"
import { useAuthStore } from "../../presentation/auth/context/useAuthStore"

export const UserSelectComponent = ({ onUserSelect }) => {
  const [showModal, setShowModal] = useState(false)
  const { selectedUser } = useAuthStore()

  const { data: users = [], isLoading, error, refetch, isRefetching, isError } = useUsersQuery(showModal)

  // Memoize responsive calculations
  const dimensions = useMemo(() => {
    const { width, height } = Dimensions.get("window")
    const minDimension = Math.min(width, height)

    return {
      iconSize: minDimension * 0.035,
      fontSize: minDimension * 0.032,
      padding: minDimension * 0.025,
      marginBottom: height * 0.03,
    }
  }, [])

  const handleOpenModal = () => {
    console.log("📱 Opening user modal")
    setShowModal(true)
  }

  const handleCloseModal = () => {
    console.log("📱 Closing user modal")
    setShowModal(false)
  }

  const handleUserSelect = (user) => {
    console.log("✅ User selected:", user.name)
    onUserSelect(user)
    handleCloseModal()
  }

  const handleRetry = () => {
    console.log("🔄 Manual retry requested")
    refetch()
  }

  // Memoize modal props to prevent unnecessary re-renders
  const modalProps = useMemo(
    () => ({
      visible: showModal,
      users,
      loading: isLoading || isRefetching,
      error: isError ? error?.message || "Error de conexión" : null,
      onClose: handleCloseModal,
      onUserSelect: handleUserSelect,
      onRetry: handleRetry,
    }),
    [showModal, users, isLoading, isRefetching, isError, error],
  )

  return (
    <>
      <TouchableOpacity
        onPress={handleOpenModal}
        className="w-full bg-white border-2 border-gray-300 rounded-2xl flex-row items-center justify-between"
        style={{
          padding: dimensions.padding,
          marginBottom: dimensions.marginBottom,
        }}
      >
        <View className="flex-row items-center flex-1">
          <User size={dimensions.iconSize} color="#6b7280" />
          <Text className="text-gray-700 ml-4" style={{ fontSize: dimensions.fontSize }}>
            {selectedUser ? selectedUser.name : "Seleccionar Usuario"}
          </Text>
        </View>
        <ChevronDown size={dimensions.iconSize} color="#6b7280" />
      </TouchableOpacity>

      <UserSelectModal {...modalProps} />
    </>
  )
}
