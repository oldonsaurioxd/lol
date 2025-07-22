import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsers, authenticateUser } from "../../core/auth/actions/auth-actions"
import { useAuthStore } from "./context/useAuthStore"

export const useUsersQuery = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    select: (data) => (data.success ? data.data : []),
  })
}

export const useLoginMutation = () => {
  const queryClient = useQueryClient()
  const { setUser, clearPassword } = useAuthStore()

  return useMutation({
    mutationFn: authenticateUser,
    onSuccess: (response) => {
      if (response.success && response.data) {
        setUser(response.data.user)
        clearPassword()
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
    },
  })
}
