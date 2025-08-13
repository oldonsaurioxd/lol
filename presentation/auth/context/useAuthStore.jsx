import { create } from "zustand"

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  selectedUser: null,
  password: "",
  authToken: null,

  // Actions
  setUser: (user) => set({ user, isAuthenticated: true }),
  setSelectedUser: (selectedUser) => set({ selectedUser }),
  setPassword: (password) => set({ password }),
  setAuthToken: (token) => set({ authToken: token }),
  logout: () => set({ 
    user: null, 
    isAuthenticated: false, 
    selectedUser: null, 
    password: "",
    authToken: null 
  }),
  clearPassword: () => set({ password: "" }),
}))
