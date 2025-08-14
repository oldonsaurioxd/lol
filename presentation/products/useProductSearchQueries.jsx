import { useMutation, useQuery } from "@tanstack/react-query"
import { getProductByCode, scanProductCode, searchProductsByName } from "../../core/products/actions/product-search-actions"
import { useProductSearchStore } from "./context/useProductSearchStore"

export const useProductCodeMutation = () => {
  const { setSelectedProduct, setContainerInfo, setIsLoadingProduct } = useProductSearchStore()

  return useMutation({
    mutationFn: ({ productCode, containerId }) => getProductByCode(productCode, containerId),
    onMutate: () => {
      setIsLoadingProduct(true)
    },
    onSuccess: (response) => {
      if (response.success && response.data) {
        const { containerInfo, ...product } = response.data
        setSelectedProduct(product)
        setContainerInfo(containerInfo)
      }
    },
    onError: (error) => {
      console.error("Product code mutation error:", error)
      setSelectedProduct(null)
      setContainerInfo(null)
    },
    onSettled: () => {
      setIsLoadingProduct(false)
    },
  })
}

export const useScanProductMutation = () => {
  const { setIsScanning } = useProductSearchStore()

  return useMutation({
    mutationFn: scanProductCode,
    onMutate: () => {
      setIsScanning(true)
    },
    onError: (error) => {
      console.error("Scan mutation error:", error)
    },
    onSettled: () => {
      setIsScanning(false)
    },
  })
}

export const useProductSearchQuery = (searchTerm) => {
  const { setSearchResults } = useProductSearchStore()

  return useQuery({
    queryKey: ["productSearch", searchTerm],
    queryFn: () => searchProductsByName(searchTerm),
    enabled: !!searchTerm && searchTerm.length >= 2,
    select: (data) => (data.success ? data.data : []),
    onSuccess: (products) => {
      setSearchResults(products)
    },
    retry: 2,
    retryDelay: 1000,
  })
}
