import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsers, authenticateUser, logoutUser } from "../../core/auth/actions/auth-actions"
import { useAuthStore } from "./context/useAuthStore"

export const useUsersQuery = (enabled = false) => {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      console.log("🌐 Fetching users...")
      const result = await getUsers()

      if (result.success) {
        console.log("✅ Users fetched successfully:", result.data?.length || 0)
        return result.data || []
      } else {
        console.log("❌ getUsers error:", result.error)
        throw new Error(result.error || "Error de conexión")
      }
    },
    enabled,
    retry: (failureCount, error) => {
      const shouldRetry = failureCount < 2 && error?.message?.includes("conexión")
      console.log(`🔄 Retry ${failureCount + 1}/3:`, shouldRetry ? "YES" : "NO")
      return shouldRetry
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  })
}

export const useLoginMutation = () => {
  const queryClient = useQueryClient()
  const { setUser, clearPassword, setAuthToken } = useAuthStore()

  return useMutation({
    mutationFn: async ({ userId, password }) => {
      console.log("🔐 Attempting login for user:", userId)
      const result = await authenticateUser(userId, password)

      if (!result.success) {
        console.log("❌ Login failed:", result.error)
        throw new Error(result.error || "Error de autenticación")
      }

      console.log("✅ Login successful")
      return result
    },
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
