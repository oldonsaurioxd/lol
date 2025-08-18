const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:8080/api"

class ApiClient {
  constructor(baseURL) {
    this.baseURL = baseURL
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const config = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)

      // Parse response body first
      let responseData
      try {
        responseData = await response.json()
      } catch {
        responseData = { message: await response.text() }
      }

      if (!response.ok) {
        // Create a more descriptive error message
        const errorMessage = responseData?.error || responseData?.message || response.statusText
        throw new Error(`HTTP ${response.status}: ${errorMessage}`)
      }

      return { data: responseData }
    } catch (error) {
      // Handle network errors
      if (error.name === "TypeError" || error.message.includes("fetch")) {
        throw new Error("Error de conexión - Verifique su conexión a internet")
      }
      throw error
    }
  }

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

export const apiClient = new ApiClient(API_BASE_URL)
