import { apiClient } from "../../api/api"

export const authActions = {
  async login(credentials) {
    try {
      console.log("🔐 Attempting login with credentials:", { username: credentials.username })

      const loginData = {
        username: credentials.username,
        password: credentials.password,
        remember: 0,
      }

      const response = await apiClient.post("/login", loginData)

      if (response.token) {
        console.log("✅ Login successful, token received")

        // Store the token in the API client
        apiClient.setToken(response.token)

        // Create user object
        const user = {
          id: credentials.username,
          username: credentials.username,
          displayName: credentials.username,
          token: response.token,
          expiration: response.expiration,
        }

        return {
          success: true,
          user: user,
          token: response.token,
          expiration: response.expiration,
        }
      } else {
        console.error("❌ Login failed: No token in response")
        return {
          success: false,
          error: "Respuesta inválida del servidor",
        }
      }
    } catch (error) {
      console.error("❌ Login error:", error)

      // Handle CORS errors specifically
      if (error.message.includes("configuración del servidor")) {
        return {
          success: false,
          error: "Error de configuración del servidor. Contacte al administrador.",
        }
      }

      return {
        success: false,
        error: error.message || "Error de conexión. Intente nuevamente.",
      }
    }
  },

  async logout() {
    try {
      console.log("🚪 Logging out user...")

      // Clear the token from API client
      apiClient.clearToken()

      return {
        success: true,
      }
    } catch (error) {
      console.error("❌ Logout error:", error)

      // Even if logout fails, clear local token
      apiClient.clearToken()

      return {
        success: true, // Always return success for logout
      }
    }
  },

  async refreshToken() {
    try {
      console.log("🔄 Refreshing token...")

      // This would be implemented when refresh endpoint is available
      // For now, just return current token status

      return {
        success: false,
        error: "Token refresh not implemented",
      }
    } catch (error) {
      console.error("❌ Token refresh error:", error)

      return {
        success: false,
        error: error.message || "Error al renovar token",
      }
    }
  },
}
