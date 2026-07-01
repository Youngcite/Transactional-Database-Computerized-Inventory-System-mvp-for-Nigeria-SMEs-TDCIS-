import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, Category, CartItem, User, Order } from '@/types';

interface AppState {
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  user: User | null;
  orders: Order[];

  // Actions
  setProducts: (products: Product[]) => void;
  setCategories: (categories: Category[]) => void;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setUser: (user: User | null) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      products: [],
      categories: [],
      cart: [],
      user: null,
      orders: [],

      setProducts: (products) => set({ products }),
      setCategories: (categories) => set({ categories }),

      addToCart: (product, quantity) => set((state) => {
        const existingItem = state.cart.find((item) => item.productId === product.id);
        if (existingItem) {
          return {
            cart: state.cart.map((item) =>
              item.productId === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          };
        }
        return { cart: [...state.cart, { productId: product.id, quantity, product }] };
      }),

      removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter((item) => item.productId !== productId),
      })),

      updateCartQuantity: (productId, quantity) => set((state) => ({
        cart: state.cart.map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        ),
      })),

      clearCart: () => set({ cart: [] }),

      setUser: (user) => set({ user }),

      addOrder: (order) => set((state) => ({
        orders: [order, ...state.orders],
      })),

      updateOrderStatus: (orderId, status) => set((state) => ({
        orders: state.orders.map((order) =>
          order.id === orderId ? { ...order, status } : order
        ),
      })),
    }),
    {
      name: 'hikmaz-storage',
    }
  )
);
