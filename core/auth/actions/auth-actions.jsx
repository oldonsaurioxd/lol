import { apiClient } from "../../api/api"

export const getUsers = async () => {
  try {
    console.log("🌐 API GET: /auth/users")
    const response = await apiClient.get("/auth/users")

    if (response.success) {
      // Return users from response.data.users to match database structure
      return {
        success: true,
        data: response.data.users || [], // Extract users array from response
      }
    } else {
      return {
        success: false,
        error: response.error || "Error al obtener usuarios",
      }
    }
  } catch (error) {
    console.log("❌ getUsers error:", error.message)
    return {
      success: false,
      error: error.message || "Error de conexión",
    }
  }
}

export const authenticateUser = async ({ userId, password }) => {
  try {
    console.log("🌐 API POST: /auth/login")
    const response = await apiClient.post("/auth/login", {
      userId,
      password,
    })

    if (response.success) {
      return {
        success: true,
        data: response.data,
      }
    } else {
      // Parse error message from response
      let errorMessage = "Error de autenticación"

      if (response.status === 401) {
        errorMessage = "Contraseña incorrecta"
      } else if (response.status === 404) {
        errorMessage = "Usuario no encontrado"
      } else if (response.status === 400) {
        errorMessage = "Datos de login inválidos"
      } else if (response.status === 500) {
        errorMessage = "Error interno del servidor"
      } else if (response.error) {
        // Try to extract meaningful error from response
        if (typeof response.error === "string") {
          if (response.error.includes("Invalid password")) {
            errorMessage = "Contraseña incorrecta"
          } else if (response.error.includes("User not found")) {
            errorMessage = "Usuario no encontrado"
          } else {
            errorMessage = response.error
          }
        }
      }

      return {
        success: false,
        error: errorMessage,
      }
    }
  } catch (error) {
    console.log("❌ authenticateUser error:", error.message)

    // Handle network errors
    if (error.message.includes("Network") || error.message.includes("fetch")) {
      return {
        success: false,
        error: "Error de conexión. Verifique su conexión a internet.",
      }
    }

    return {
      success: false,
      error: error.message || "Error de conexión",
    }
  }
}

export const logoutUser = async () => {
  try {
    console.log("🌐 API POST: /auth/logout")
    const response = await apiClient.post("/auth/logout")

    if (response.success) {
      return {
        success: true,
        data: response.data,
      }
    } else {
      return {
        success: false,
        error: response.error || "Error al cerrar sesión",
      }
    }
  } catch (error) {
    console.log("❌ logoutUser error:", error.message)
    return {
      success: false,
      error: error.message || "Error de conexión",
    }
  }
}
