import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  condition: string;
  edition?: string;
  quantity: number;
  stock?: number;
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
        // Stock check is now done at the product page level before adding to cart
        // This hook just manages the cart state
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
          // Use the stock value passed in the item if available, otherwise no limit
          const maxStock = newItem.stock !== undefined ? newItem.stock : Infinity;
          updated[existingIndex].quantity = Math.min(maxStock, currentQty + newItem.quantity);
          // Also update the price to ensure it reflects the condition-specific price
          updated[existingIndex].price = newItem.price;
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
        const items = get().items;
        const item = items.find((i) => i.id === id);
        if (item && item.stock !== undefined) {
          // Respect the stock limit for this specific condition
          quantity = Math.min(item.stock, quantity);
        }
        set({
          items: items.map((i) => (i.id === id ? { ...i, quantity } : i)),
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
