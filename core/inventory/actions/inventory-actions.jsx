import { createProduct } from "../interfaces/inventory-interface"

export const getOrderProducts = async (orderId) => {
  // Mock data - will be replaced with actual API call
  await new Promise((resolve) => setTimeout(resolve, 500))

  const mockProducts = [
    createProduct(1, "Fertilizante NPK 20-20-20", 6.0, 0, "KG"),
    createProduct(2, "Sulfato de Potasio", 0.43, 0, "L"),
    createProduct(3, "Urea Granulada", 2.5, 0, "KG"),
    createProduct(4, "Micronutrientes Líquidos", 1.2, 0, "L"),
    createProduct(5, "Quelato de Hierro", 0.8, 0, "KG"),
  ]

  return {
    success: true,
    data: mockProducts,
  }
}

export const scanProductContainer = async (productId) => {
  // Mock API call - will be replaced with actual API call
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const mockContainerData = {
    1: { containerId: "CNT-001", amount: 2.3, unit: "KG", containerType: "Saco 25kg" },
    2: { containerId: "CNT-002", amount: 0.15, unit: "L", containerType: "Bidón 1L" },
    3: { containerId: "CNT-003", amount: 1.8, unit: "KG", containerType: "Saco 20kg" },
    4: { containerId: "CNT-004", amount: 0.4, unit: "L", containerType: "Botella 500ml" },
    5: { containerId: "CNT-005", amount: 0.25, unit: "KG", containerType: "Bolsa 1kg" },
  }

  const containerInfo = mockContainerData[productId]

  if (!containerInfo) {
    return {
      success: false,
      error: "Contenedor no encontrado",
    }
  }

  return {
    success: true,
    data: {
      productId,
      ...containerInfo,
      timestamp: new Date().toISOString(),
    },
  }
}
