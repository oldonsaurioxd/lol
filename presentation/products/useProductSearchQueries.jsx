import { useMutation } from "@tanstack/react-query"
import { getProductByCode, scanProductCode } from "../../core/products/actions/product-search-actions"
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
    onSettled: () => {
      setIsScanning(false)
    },
  })
}
