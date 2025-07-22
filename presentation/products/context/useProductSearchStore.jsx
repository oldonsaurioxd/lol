import { create } from "zustand"

export const useProductSearchStore = create((set, get) => ({
  productCode: "",
  selectedProduct: null,
  containerInfo: null,
  isScanning: false,
  isLoadingProduct: false,

  // Actions
  setProductCode: (code) => set({ productCode: code }),
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  setContainerInfo: (containerInfo) => set({ containerInfo }),
  setIsScanning: (isScanning) => set({ isScanning }),
  setIsLoadingProduct: (isLoadingProduct) => set({ isLoadingProduct }),
  clearSearch: () => set({ productCode: "", selectedProduct: null, containerInfo: null }),
}))
