import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsers, authenticateUser, logoutUser } from "../../core/auth/actions/auth-actions"
import { useAuthStore } from "./context/useAuthStore"

export const useUsersQuery = (enabled = true) => {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const result = await getUsers()
      if (result.success) {
        return result.data
      }
      throw new Error(result.error || "Failed to load users")
    },
    retry: (failureCount, error) => {
      console.log(`🔄 Retry ${failureCount + 1}/3: ${error?.message}`)
      return failureCount < 2
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    enabled,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    staleTime: 5 * 60 * 1000,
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
        }
      }
    },
    onError: (error) => {
      console.error("❌ Login error:", error.message)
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
      console.error("❌ Logout error:", error.message)
      logout()
    },
  })
}
