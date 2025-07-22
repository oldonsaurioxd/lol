import { create } from "zustand"

export const useOrderProgressStore = create((set, get) => ({
  orderProgress: {}, // { orderId: { products: [...], completedCount: 0 } }

  // Actions
  saveOrderProgress: (orderId, products) =>
    set((state) => ({
      orderProgress: {
        ...state.orderProgress,
        [orderId]: {
          products,
          completedCount: products.filter((p) => p.status === "completed").length,
          lastUpdated: new Date().toISOString(),
        },
      },
    })),

  getOrderProgress: (orderId) => {
    const state = get()
    return state.orderProgress[orderId] || null
  },

  clearOrderProgress: (orderId) =>
    set((state) => {
      const newProgress = { ...state.orderProgress }
      delete newProgress[orderId]
      return { orderProgress: newProgress }
    }),

  clearAllProgress: () => set({ orderProgress: {} }),
}))
