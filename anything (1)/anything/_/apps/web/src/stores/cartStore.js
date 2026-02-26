import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      vendorId: null,
      vendorName: null,

      addItem: (product, vendor) => {
        const { items, vendorId } = get();

        // If cart has items from different vendor, clear cart
        if (vendorId && vendorId !== vendor.id) {
          if (
            !confirm(
              `Your cart has items from ${get().vendorName}. Do you want to clear it and add items from ${vendor.name}?`,
            )
          ) {
            return;
          }
          set({ items: [], vendorId: null, vendorName: null });
        }

        const existingItem = items.find((item) => item.id === product.id);

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          });
        } else {
          set({
            items: [...items, { ...product, quantity: 1 }],
            vendorId: vendor.id,
            vendorName: vendor.name,
          });
        }
      },

      removeItem: (productId) => {
        const newItems = get().items.filter((item) => item.id !== productId);
        set({
          items: newItems,
          vendorId: newItems.length === 0 ? null : get().vendorId,
          vendorName: newItems.length === 0 ? null : get().vendorName,
        });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === productId ? { ...item, quantity } : item,
          ),
        });
      },

      clearCart: () => {
        set({ items: [], vendorId: null, vendorName: null });
      },

      getTotal: () => {
        return get().items.reduce((total, item) => {
          return total + parseFloat(item.price) * item.quantity;
        }, 0);
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: "shopping-cart",
    },
  ),
);
