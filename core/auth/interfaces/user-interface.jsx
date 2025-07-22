// User interface definitions
export const UserRoles = {
  ADMIN: "Administrador",
  SUPERVISOR: "Supervisor",
  OPERATOR: "Operador",
}

// User interface structure
export const createUser = (id, name, role) => ({
  id,
  name,
  role,
})

// Login credentials structure
export const createLoginCredentials = (userId, password) => ({
  userId,
  password,
})

// Auth response structure
export const createAuthResponse = (user, token = null) => ({
  user,
  token,
})
