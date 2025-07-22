import { useQuery, useMutation } from "@tanstack/react-query"
import { getOrderProducts, scanProductContainer } from "../../core/inventory/actions/inventory-actions"
import { useInventoryStore } from "./context/useInventoryStore"

export const useOrderProductsQuery = (orderId) => {
  const { setProducts } = useInventoryStore()

  return useQuery({
    queryKey: ["orderProducts", orderId],
    queryFn: () => getOrderProducts(orderId),
    select: (data) => (data.success ? data.data : []),
    onSuccess: (products) => {
      if (products) {
        setProducts(products)
      }
    },
  })
}

export const useScanProductMutation = () => {
  const { addScannedContainer, setIsScanning } = useInventoryStore()

  return useMutation({
    mutationFn: scanProductContainer,
    onMutate: () => {
      setIsScanning(true)
    },
    onSuccess: (response) => {
      if (response.success && response.data) {
        const { productId, containerId, amount, containerType, timestamp } = response.data

        const container = {
          id: containerId,
          amount,
          type: containerType,
          timestamp,
        }

        addScannedContainer(productId, container)
      }
    },
    onSettled: () => {
      setIsScanning(false)
    },
  })
}
