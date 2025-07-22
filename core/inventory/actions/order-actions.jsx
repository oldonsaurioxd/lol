import { createOrder, createOrderProduct } from "../interfaces/order-interface"

export const getAvailableOrders = async () => {
  // Mock API call - will be replaced with actual API call
  await new Promise((resolve) => setTimeout(resolve, 500))

  const mockOrders = [
    createOrder(
      "ORD-001",
      "Riego Paltos",
      [
        createOrderProduct("Fertilizante NPK 20-20-20", 6.0, "KG"),
        createOrderProduct("Sulfato de Potasio", 0.43, "L"),
        createOrderProduct("Urea Granulada", 2.5, "KG"),
        createOrderProduct("Micronutrientes Líquidos", 1.2, "L"),
        createOrderProduct("Quelato de Hierro", 0.8, "KG"),
      ],
      "pending",
      "2024-01-15",
      "high",
    ),
    createOrder(
      "ORD-002",
      "Fertilización Viñas",
      [
        createOrderProduct("Fertilizante NPK 15-15-15", 8.5, "KG"),
        createOrderProduct("Sulfato de Magnesio", 1.2, "KG"),
        createOrderProduct("Ácido Húmico", 0.5, "L"),
      ],
      "pending",
      "2024-01-14",
      "normal",
    ),
    createOrder(
      "ORD-003",
      "Tratamiento Cítricos",
      [
        createOrderProduct("Fertilizante Foliar", 2.0, "L"),
        createOrderProduct("Quelato de Zinc", 0.3, "KG"),
        createOrderProduct("Sulfato de Cobre", 1.5, "KG"),
        createOrderProduct("Aceite Mineral", 3.0, "L"),
        createOrderProduct("Surfactante", 0.2, "L"),
        createOrderProduct("Regulador de pH", 0.8, "L"),
        createOrderProduct("Antioxidante", 0.4, "KG"),
      ],
      "pending",
      "2024-01-13",
      "urgent",
    ),
    createOrder(
      "ORD-004",
      "Nutrición Hortalizas",
      [createOrderProduct("Fertilizante 20-10-20", 4.2, "KG"), createOrderProduct("Calcio Líquido", 1.8, "L")],
      "pending",
      "2024-01-12",
      "normal",
    ),
  ]

  return {
    success: true,
    data: mockOrders,
  }
}

export const getOrderById = async (orderId) => {
  // Mock API call - will be replaced with actual API call
  await new Promise((resolve) => setTimeout(resolve, 300))

  const orders = await getAvailableOrders()
  if (!orders.success || !orders.data) {
    return { success: false, error: "Failed to load orders" }
  }

  const order = orders.data.find((o) => o.id === orderId)
  if (!order) {
    return { success: false, error: "Order not found" }
  }

  return {
    success: true,
    data: order,
  }
}
