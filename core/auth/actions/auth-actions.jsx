export const getUsers = async () => {
  // Mock data for now - will be replaced with actual API call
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
}

export const authenticateUser = async (credentials) => {
  // Mock authentication - will be replaced with actual API call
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
    data: { user },
  }
}
