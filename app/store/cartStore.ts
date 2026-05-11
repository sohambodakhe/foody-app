import { create } from "zustand";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  cart: CartItem[];

  addToCart: (item: CartItem) => void;

  increaseQuantity: (id: string) => void;

  decreaseQuantity: (id: string) => void;

  clearCart: () => void;
}

export const useCartStore = create<CartState>(
  (set) => ({
    cart: [],

    addToCart: (item) =>
      set((state) => {
        const existing =
          state.cart.find(
            (cartItem) =>
              cartItem.id === item.id
          );

        if (existing) {
          return {
            cart: state.cart.map(
              (cartItem) =>
                cartItem.id === item.id
                  ? {
                      ...cartItem,
                      quantity:
                        cartItem.quantity +
                        1,
                    }
                  : cartItem
            ),
          };
        }

        return {
          cart: [
            ...state.cart,
            {
              ...item,
              quantity: 1,
            },
          ],
        };
      }),

    increaseQuantity: (id) =>
      set((state) => ({
        cart: state.cart.map((item) =>
          item.id === id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        ),
      })),

    decreaseQuantity: (id) =>
      set((state) => ({
        cart: state.cart
          .map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity:
                    item.quantity - 1,
                }
              : item
          )

          .filter(
            (item) => item.quantity > 0
          ),
      })),

    clearCart: () =>
      set({
        cart: [],
      }),
  })
);