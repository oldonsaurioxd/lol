import { createWarehouseStock, createProductDetail } from "../interfaces/product-search-interface"

export const getProductByCode = async (productCode, scannedContainerId = null) => {
  // Mock API call - will be replaced with actual API call
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Mock product database with numeric IDs
  const mockProducts = {
    1: createProductDetail(
      1,
      "Fertilizante NPK 20-20-20",
      "1",
      "Fertilizantes",
      "Fertilizante granulado de liberación rápida con balance nutricional 20-20-20 ideal para cultivos de alta demanda nutricional.",
      "KG",
      [
        createWarehouseStock("W001", "Bodega AQ", 15.2, "KG", "2024-01-15"),
        createWarehouseStock("W002", "Bodega Norte", 20.3, "KG", "2024-01-14"),
        createWarehouseStock("W003", "Bodega Sur", 10.0, "KG", "2024-01-13"),
      ],
      [],
      {
        nitrogen: "20%",
        phosphorus: "20%",
        potassium: "20%",
        presentation: "Saco 25kg",
        solubility: "Alta",
        ph: "6.5 - 7.0",
      },
    ),
    2: createProductDetail(
      2,
      "Sulfato de Potasio",
      "2",
      "Fertilizantes",
      "Fertilizante líquido concentrado rico en potasio, ideal para etapas de floración y fructificación.",
      "L",
      [
        createWarehouseStock("W001", "Bodega AQ", 5.5, "L", "2024-01-14"),
        createWarehouseStock("W004", "Bodega Central", 7.3, "L", "2024-01-12"),
      ],
      [],
      {
        potassium: "52%",
        sulfur: "18%",
        presentation: "Bidón 20L",
        concentration: "Alta",
        ph: "7.0 - 8.0",
      },
    ),
    3: createProductDetail(
      3,
      "Urea Granulada",
      "3",
      "Fertilizantes",
      "Fertilizante nitrogenado de alta concentración para aplicación directa al suelo.",
      "KG",
      [
        createWarehouseStock("W002", "Bodega Norte", 30.0, "KG", "2024-01-15"),
        createWarehouseStock("W003", "Bodega Sur", 25.5, "KG", "2024-01-13"),
        createWarehouseStock("W004", "Bodega Central", 22.7, "KG", "2024-01-11"),
      ],
      [],
      {
        nitrogen: "46%",
        presentation: "Saco 50kg",
        solubility: "Alta",
        ph: "Neutro",
      },
    ),
    4: createProductDetail(
      4,
      "Micronutrientes Líquidos",
      "4",
      "Micronutrientes",
      "Solución concentrada de micronutrientes esenciales para el desarrollo vegetal.",
      "L",
      [
        createWarehouseStock("W001", "Bodega AQ", 3.2, "L", "2024-01-14"),
        createWarehouseStock("W002", "Bodega Norte", 5.7, "L", "2024-01-12"),
      ],
      [],
      {
        iron: "2.5%",
        zinc: "1.2%",
        presentation: "Botella 1L",
        concentration: "Concentrado",
      },
    ),
    5: createProductDetail(
      5,
      "Quelato de Hierro",
      "5",
      "Micronutrientes",
      "Quelato de hierro de alta disponibilidad para corrección de deficiencias.",
      "KG",
      [
        createWarehouseStock("W003", "Bodega Sur", 8.1, "KG", "2024-01-13"),
        createWarehouseStock("W004", "Bodega Central", 7.5, "KG", "2024-01-11"),
      ],
      [],
      {
        iron: "6%",
        presentation: "Bolsa 1kg",
        solubility: "Alta",
      },
    ),
  }

  const product = mockProducts[productCode.toString()]

  if (!product) {
    return {
      success: false,
      error: "Producto no encontrado",
    }
  }

  // If scanned, add container information
  let containerInfo = null
  if (scannedContainerId) {
    // Mock container data based on scanned ID
    const mockContainerData = {
      "CNT-001": { amount: 2.3, containerType: "Saco 25kg" },
      "CNT-002": { amount: 0.15, containerType: "Bidón 1L" },
      "CNT-003": { amount: 1.8, containerType: "Saco 20kg" },
      "CNT-004": { amount: 0.4, containerType: "Botella 500ml" },
      "CNT-005": { amount: 0.25, containerType: "Bolsa 1kg" },
    }

    containerInfo = mockContainerData[scannedContainerId] || {
      amount: 1.0,
      containerType: "Contenedor estándar",
    }
  }

  return {
    success: true,
    data: {
      ...product,
      containerInfo,
    },
  }
}

export const scanProductCode = async () => {
  // Mock scanning - will be replaced with actual camera scanning
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // Mock scanned numeric codes
  const mockScannedCodes = ["1", "2", "3", "4", "5"]
  const mockContainerIds = ["CNT-001", "CNT-002", "CNT-003", "CNT-004", "CNT-005"]

  const randomCode = mockScannedCodes[Math.floor(Math.random() * mockScannedCodes.length)]
  const randomContainer = mockContainerIds[Math.floor(Math.random() * mockContainerIds.length)]

  return {
    success: true,
    data: {
      productCode: randomCode,
      containerId: randomContainer,
    },
  }
}
