// Product status constants
export const ProductStatus = {
  PENDING: "pending",
  PARTIAL: "partial",
  COMPLETED: "completed",
}

// Container structure
export const createContainer = (id, amount, type, timestamp) => ({
  id,
  amount,
  type,
  timestamp,
})

// Product structure
export const createProduct = (
  id,
  name,
  needed,
  current,
  unit,
  status = ProductStatus.PENDING,
  scannedContainers = [],
) => ({
  id,
  name,
  needed,
  current,
  unit,
  status,
  scannedContainers,
})

// Order structure
export const createOrder = (id, name, products, warehouse = null, operator = null, date = null, time = null) => ({
  id,
  name,
  products,
  warehouse,
  operator,
  date,
  time,
})

// Scan result structure
export const createScanResult = (productId, containerId, amount, unit, containerType, timestamp) => ({
  productId,
  containerId,
  amount,
  unit,
  containerType,
  timestamp,
})
