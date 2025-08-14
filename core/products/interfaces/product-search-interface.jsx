// Product search result structure
export const createProductSearchResult = (
  id,
  name,
  code,
  category,
  totalStock,
  warehouses = [],
  lastUpdated = null,
) => ({
  id,
  name,
  code,
  category,
  totalStock,
  warehouses,
  lastUpdated,
})

// Warehouse stock structure
export const createWarehouseStock = (warehouseId, warehouseName, stock, unit, lastMovement = null) => ({
  warehouseId,
  warehouseName,
  stock,
  unit,
  lastMovement,
})

// Product detail structure
export const createProductDetail = (
  id,
  name,
  code,
  category,
  description,
  unit,
  warehouses = [],
  movements = [],
  specifications = {},
) => ({
  id,
  name,
  code,
  category,
  description,
  unit,
  warehouses,
  movements,
  specifications,
})

// Movement structure
export const createMovement = (id, type, quantity, date, operator, warehouse, orderId = null) => ({
  id,
  type, // 'entrada', 'salida', 'traspaso'
  quantity,
  date,
  operator,
  warehouse,
  orderId,
})

// Container information structure
export const createContainerInfo = (containerId, amount, containerType, unit) => ({
  containerId,
  amount,
  containerType,
  unit,
})

// Scanned data structure
export const createScannedData = (productCode, containerId = null) => ({
  productCode,
  containerId,
})
