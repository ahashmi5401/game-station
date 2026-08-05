import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProductById } from "@/lib/data/products";

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  condition: string;
  edition?: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  // Actions
  addItem: (item: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  // Computed
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (newItem) => {
        const product = getProductById(newItem.productId);
        if (product && (product.stock !== undefined ? product.stock <= 0 : !product.inStock)) {
          return;
        }

        const items = get().items;
        const existingIndex = items.findIndex(
          (i) =>
            i.productId === newItem.productId &&
            i.condition === newItem.condition &&
            (i.edition || "") === (newItem.edition || "")
        );

        if (existingIndex >= 0) {
          const updated = [...items];
          const currentQty = updated[existingIndex].quantity;
          const maxStock = product?.stock !== undefined ? product.stock : Infinity;
          updated[existingIndex].quantity = Math.min(maxStock, currentQty + newItem.quantity);
          set({ items: updated, isOpen: true });
        } else {
          const id = `${newItem.productId}-${newItem.condition}-${newItem.edition || "std"}-${Date.now()}`;
          set({ items: [...items, { ...newItem, id }], isOpen: true });
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((i) => (i.id === id ? { ...i, quantity } : i)),
        });
      },

      clearCart: () => set({ items: [] }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    {
      name: "game-station-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);
