const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080/api"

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
      console.log(`🌐 ${config.method || "GET"} ${url}`)
      const response = await fetch(url, config)
      const data = await response.json()

      if (response.ok) {
        console.log(`✅ ${config.method || "GET"} ${url} - Success`)
        return {
          success: true,
          data,
          status: response.status,
        }
      } else {
        console.log(`❌ ${config.method || "GET"} ${url} - Error:`, data)
        return {
          success: false,
          error: data.error || data.message || "Request failed",
          status: response.status,
        }
      }
    } catch (error) {
      console.log(`❌ ${config.method || "GET"} ${url} - Network Error:`, error.message)
      return {
        success: false,
        error: error.message || "Network error",
        status: 0,
      }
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
