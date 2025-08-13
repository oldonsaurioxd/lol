// Core API configuration
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "https://testendpoint.com/api"

export class ApiClient {
  constructor(baseURL = API_BASE_URL) {
    this.baseURL = baseURL
  }

  async request(endpoint, options = {}) {
    try {
      // Add authentication token to headers if user is logged in
      const authToken = null // Get from storage: await AsyncStorage.getItem('authToken')
      
      const headers = {
        "Content-Type": "application/json",
        ...options.headers,
      }

      // Add authorization header if token exists
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`
      }

      const response = await fetch(`${this.baseURL}${endpoint}`, {
        headers,
        ...options,
      })

      const data = await response.json()

      if (!response.ok) {
        return {
          success: false,
          error: data.message || data.error || "Request failed",
          statusCode: response.status
        }
      }

      return {
        success: true,
        data,
        statusCode: response.status
      }
    } catch (error) {
      console.error("API Request Error:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Network error",
        statusCode: 0
      }
    }
  }

  async get(endpoint) {
    return this.request(endpoint, { method: "GET" })
  }

  async post(endpoint, body) {
    return this.request(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    })
  }

  async put(endpoint, body) {
    return this.request(endpoint, {
      method: "PUT",
      body: JSON.stringify(body),
    })
  }

  async delete(endpoint) {
    return this.request(endpoint, { method: "DELETE" })
  }
}

export const apiClient = new ApiClient()
