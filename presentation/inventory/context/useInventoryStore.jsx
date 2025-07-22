import { create } from "zustand"

export const useInventoryStore = create((set, get) => ({
  currentOrder: null,
  products: [],
  isScanning: false,

  // Actions
  setCurrentOrder: (currentOrder) => set({ currentOrder }),
  setProducts: (products) => set({ products }),
  setIsScanning: (isScanning) => set({ isScanning }),

  updateProduct: (productId, updates) =>
    set((state) => ({
      products: state.products.map((p) => (p.id === productId ? { ...p, ...updates } : p)),
    })),

  addScannedContainer: (productId, container) =>
    set((state) => ({
      products: state.products.map((p) => {
        if (p.id === productId) {
          const newCurrent = p.current + container.amount
          const status = newCurrent >= p.needed ? "completed" : "partial"

          return {
            ...p,
            current: newCurrent,
            status,
            scannedContainers: [...p.scannedContainers, container],
          }
        }
        return p
      }),
    })),
}))
