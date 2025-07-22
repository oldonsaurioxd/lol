"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity } from "react-native"
import { User, ChevronDown } from "lucide-react-native"
import { UserSelectModal } from "../modals/UserSelectModal"
import { useUsersQuery } from "../../presentation/auth/useAuthQueries"
import { useAuthStore } from "../../presentation/auth/context/useAuthStore"

export const UserSelectComponent = ({ onUserSelect }) => {
  const [showModal, setShowModal] = useState(false)
  const { selectedUser } = useAuthStore()
  const { data: users = [], isLoading: usersLoading } = useUsersQuery()

  const handleUserSelect = (user) => {
    onUserSelect(user)
    setShowModal(false)
  }

  return (
    <>
      <TouchableOpacity
        onPress={() => setShowModal(true)}
        className="w-full py-4 bg-white border-2 border-gray-300 rounded-2xl p-6 mb-6 flex-row items-center justify-between"
      >
        <View className="flex-row items-center flex-1">
          <User size={24} color="#6b7280" />
          <Text className="text-xl text-gray-700 ml-4">{selectedUser ? selectedUser.name : "Seleccionar Usuario"}</Text>
        </View>
        <ChevronDown size={24} color="#6b7280" />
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
