import { apiClient } from "../../api/api"

export const getUsers = async () => {
  try {
    console.log("🌐 Fetching users...")
    const response = await apiClient.get("/auth/users")
    console.log("✅ Users loaded:", response.data?.users?.length || 0)
    return {
      success: true,
      data: response.data.users || [], // Fixed to match database structure
    }
  } catch (error) {
    console.log("❌ Users fetch failed:", error.message)
    return {
      success: false,
      error: error.message || "Error de conexión",
    }
  }
}

export const authenticateUser = async ({ userId, password }) => {
  try {
    console.log("🌐 Authenticating user...")
    const response = await apiClient.post("/auth/login", { userId, password })
    console.log("✅ Authentication successful")
    return {
      success: true,
      data: response.data,
    }
  } catch (error) {
    console.log("❌ Authentication failed:", error.message)

    // Parse and customize error messages
    let customError = "Error de autenticación"

    if (error.message.includes("401")) {
      customError = "Contraseña incorrecta"
    } else if (error.message.includes("404")) {
      customError = "Usuario no encontrado"
    } else if (error.message.includes("400")) {
      customError = "Datos de login inválidos"
    } else if (error.message.includes("500")) {
      customError = "Error interno del servidor"
    } else if (error.message.includes("conexión") || error.message.includes("fetch")) {
      customError = "Error de conexión. Verifique su conexión a internet."
    }

    return {
      success: false,
      error: customError,
    }
  }
}

export const logoutUser = async () => {
  try {
    console.log("🌐 Logging out...")
    const response = await apiClient.post("/auth/logout")
    console.log("✅ Logout successful")
    return {
      success: true,
      data: response.data,
    }
  } catch (error) {
    console.log("❌ Logout failed:", error.message)
    return {
      success: false,
      error: error.message || "Error al cerrar sesión",
    }
  }
}
