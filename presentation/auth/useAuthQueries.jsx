import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsers, authenticateUser, logoutUser } from "../../core/auth/actions/auth-actions"
import { useAuthStore } from "./context/useAuthStore"

export const useUsersQuery = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    select: (data) => (data.success ? data.data : []),
    retry: 3,
    retryDelay: 1000,
  })
}

export const useLoginMutation = () => {
  const queryClient = useQueryClient()
  const { setUser, clearPassword, setAuthToken } = useAuthStore()

  return useMutation({
    mutationFn: authenticateUser,
    onSuccess: (response) => {
      if (response.success && response.data) {
        setUser(response.data.user)
        clearPassword()
        
        if (response.data.token) {
          setAuthToken(response.data.token)
          // AsyncStorage.setItem('authToken', response.data.token)
        }
      }
    },
    onError: (error) => {
      console.error("Login mutation error:", error)
      clearPassword()
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
    },
  })
}

export const useLogoutMutation = () => {
  const queryClient = useQueryClient()
  const { logout } = useAuthStore()

  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      logout()
      queryClient.clear()
    },
    onError: (error) => {
      console.error("Logout error:", error)
      logout()
    },
  })
}
