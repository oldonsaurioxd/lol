import { create } from "zustand"

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  selectedUser: null,
  password: "",

  // Actions
  setUser: (user) => set({ user, isAuthenticated: true }),
  setSelectedUser: (selectedUser) => set({ selectedUser }),
  setPassword: (password) => set({ password }),
  logout: () => set({ user: null, isAuthenticated: false, selectedUser: null, password: "" }),
  clearPassword: () => set({ password: "" }),
}))
