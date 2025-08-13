import { apiClient } from "../../api/api"

export const getUsers = async () => {
  try {
    // TODO: Replace with actual API endpoint
    // const response = await apiClient.get("/auth/users")
    
    // MOCK DATA - Remove when connecting to real API
    await new Promise((resolve) => setTimeout(resolve, 500))
    const mockUsers = [
      { id: 1, name: "Juan Pérez", role: "Administrador" },
      { id: 2, name: "María García", role: "Supervisor" },
      { id: 3, name: "Carlos López", role: "Operador" },
      { id: 4, name: "Ana Martínez", role: "Supervisor" },
      { id: 5, name: "Luis Rodríguez", role: "Operador" },
      { id: 6, name: "Carmen Sánchez", role: "Administrador" },
      { id: 7, name: "Pedro Jiménez", role: "Operador" },
      { id: 8, name: "Laura Torres", role: "Supervisor" },
    ]

    return {
      success: true,
      data: mockUsers,
    }

    /* 
    // REAL API IMPLEMENTATION - Uncomment when ready
    const response = await apiClient.get("/auth/users")
    
    if (response.success) {
      return {
        success: true,
        data: response.data.users || response.data
      }
    } else {
      return {
        success: false,
        error: response.error || "Failed to load users"
      }
    }
    */
  } catch (error) {
    console.error("Get users error:", error)
    return {
      success: false,
      error: "Failed to load users"
    }
  }
}

export const authenticateUser = async (credentials) => {
  try {
    // TODO: Replace with actual API endpoint
    // Expected API endpoint: POST /auth/login
    // Expected request body: { userId: number, password: string }
    // Expected response: { success: boolean, data: { user: User, token?: string }, error?: string }
    
    // MOCK AUTHENTICATION - Remove when connecting to real API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const users = await getUsers()
    if (!users.success || !users.data) {
      return { success: false, error: "Failed to load users" }
    }

    const user = users.data.find((u) => u.id === credentials.userId)
    if (!user) {
      return { success: false, error: "Usuario no encontrado" }
    }

    // Mock password validation (in real app, this would be server-side)
    if (credentials.password.length !== 6) {
      return { success: false, error: "Contraseña incorrecta" }
    }

    return {
      success: true,
      data: { 
        user,
        // TODO: Real API should return a JWT token
        token: "mock_jwt_token_12345"
      },
    }

    /* 
    // REAL API IMPLEMENTATION - Uncomment when ready
    const response = await apiClient.post("/auth/login", {
      userId: credentials.userId,
      password: credentials.password
    })
    
    if (response.success) {
      return {
        success: true,
        data: {
          user: response.data.user,
          token: response.data.token
        }
      }
    } else {
      // Handle different error cases
      if (response.statusCode === 401) {
        return { success: false, error: "Credenciales incorrectas" }
      } else if (response.statusCode === 404) {
        return { success: false, error: "Usuario no encontrado" }
      } else {
        return { success: false, error: response.error || "Error de autenticación" }
      }
    }
    */
  } catch (error) {
    console.error("Authentication error:", error)
    return {
      success: false,
      error: "Error de conexión"
    }
  }
}

// TODO: Add logout function for real API
export const logoutUser = async () => {
  try {
    // TODO: Call logout endpoint if needed
    // const response = await apiClient.post("/auth/logout")
    
    // TODO: Clear stored authentication token
    // await AsyncStorage.removeItem('authToken')
    
    return { success: true }
  } catch (error) {
    console.error("Logout error:", error)
    return { success: false, error: "Error al cerrar sesión" }
  }
}
