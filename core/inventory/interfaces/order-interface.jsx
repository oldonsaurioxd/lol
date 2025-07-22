// Order product structure
export const createOrderProduct = (name, quantity, unit) => ({
  name,
  quantity,
  unit,
})

// Enhanced order structure
export const createOrder = (id, name, products = [], status = "pending", createdDate = null, priority = "normal") => ({
  id,
  name,
  products,
  status, // 'pending', 'in_progress', 'completed', 'cancelled'
  createdDate,
  priority, // 'low', 'normal', 'high', 'urgent'
})

// Order status constants
export const OrderStatus = {
  PENDING: "pending",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
}

// Order priority constants
export const OrderPriority = {
  LOW: "low",
  NORMAL: "normal",
  HIGH: "high",
  URGENT: "urgent",
}
