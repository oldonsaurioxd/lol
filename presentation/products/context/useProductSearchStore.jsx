import { create } from "zustand"

export const useProductSearchStore = create((set, get) => ({
  productCode: "",
  selectedProduct: null,
  containerInfo: null,
  isScanning: false,
  isLoadingProduct: false,
  searchResults: [],
  searchTerm: "",

  // Actions
  setProductCode: (code) => set({ productCode: code }),
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  setContainerInfo: (containerInfo) => set({ containerInfo }),
  setIsScanning: (isScanning) => set({ isScanning }),
  setIsLoadingProduct: (isLoadingProduct) => set({ isLoadingProduct }),
  setSearchResults: (results) => set({ searchResults: results }),
  setSearchTerm: (term) => set({ searchTerm: term }),
  
  clearSearch: () => set({ 
    productCode: "", 
    selectedProduct: null, 
    containerInfo: null,
    searchResults: [],
    searchTerm: ""
  }),
  
  clearScanning: () => set({ 
    isScanning: false,
    isLoadingProduct: false 
  }),
}))
