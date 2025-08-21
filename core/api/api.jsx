const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3000/api"

class ApiClient {
  constructor() {
    this.token = null
    this.baseURL = API_BASE_URL
  }

  setToken(token) {
    this.token = token
  }

  clearToken() {
    this.token = null
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`

    const config = {
      mode: "cors",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    }

    // Add authorization header if token exists
    if (this.token) {
      config.headers.Authorization = this.token
    }

    try {
      console.log(`🌐 Making ${config.method || "GET"} request to:`, url)

      const response = await fetch(url, config)

      console.log(`📡 Response status:`, response.status)

      // Handle different response types
      if (!response.ok) {
        let errorMessage = "Error desconocido"

        switch (response.status) {
          case 400:
            errorMessage = "Datos de login inválidos"
            break
          case 401:
            errorMessage = "Contraseña incorrecta"
            break
          case 404:
            errorMessage = "Usuario no encontrado"
            break
          case 500:
            errorMessage = "Error interno del servidor"
            break
          case 503:
            errorMessage = "Servicio no disponible"
            break
          default:
            errorMessage = `Error del servidor (${response.status})`
        }

        throw new Error(errorMessage)
      }

      const data = await response.json()
      console.log(`✅ Response data:`, data)

      return data
    } catch (error) {
      console.error(`❌ Request failed:`, error)

      // Handle CORS and network errors
      if (error.message.includes("CORS") || error.message.includes("fetch")) {
        throw new Error("Error de configuración del servidor. Contacte al administrador.")
      }

      if (error.message.includes("NetworkError") || error.message.includes("Failed to fetch")) {
        throw new Error("Error de conexión. Verifique su conexión a internet.")
      }

      throw error
    }
  }

  // HTTP Methods
  async get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: "GET" })
  }

  async post(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async put(endpoint, data, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: "DELETE" })
  }
}

// Create and export singleton instance
export const apiClient = new ApiClient()
