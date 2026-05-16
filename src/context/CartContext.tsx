'use client';

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from 'react';
import {
  createCart,
  addToCart,
  updateCartLine,
  removeFromCart,
} from '@/lib/shopify/actions';
import type { Cart } from '@/lib/shopify/types';

const CART_ID_KEY = 'posturley_cart_id';

interface CartState {
  cart: Cart | null;
  isOpen: boolean;
  isLoading: boolean;
}

type CartAction =
  | { type: 'SET_CART'; cart: Cart }
  | { type: 'SET_OPEN'; open: boolean }
  | { type: 'SET_LOADING'; loading: boolean };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'SET_CART':
      return { ...state, cart: action.cart };
    case 'SET_OPEN':
      return { ...state, isOpen: action.open };
    case 'SET_LOADING':
      return { ...state, isLoading: action.loading };
    default:
      return state;
  }
}

interface CartContextValue {
  state: CartState;
  addItem: (variantId: string, quantity?: number) => Promise<void>;
  updateItem: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    cart: null,
    isOpen: false,
    isLoading: false,
  });

  useEffect(() => {
    // Cart is lazily created on first add; nothing to restore on mount
    // since Shopify Storefront API doesn't expose a GET cart by ID
  }, []);

  const addItem = useCallback(async (variantId: string, quantity = 1) => {
    dispatch({ type: 'SET_LOADING', loading: true });
    try {
      const cartId = localStorage.getItem(CART_ID_KEY);
      const cart = cartId
        ? await addToCart(cartId, variantId, quantity)
        : await createCart(variantId, quantity);
      localStorage.setItem(CART_ID_KEY, cart.id);
      dispatch({ type: 'SET_CART', cart });
      dispatch({ type: 'SET_OPEN', open: true });
    } finally {
      dispatch({ type: 'SET_LOADING', loading: false });
    }
  }, []);

  const updateItem = useCallback(async (lineId: string, quantity: number) => {
    const cartId = localStorage.getItem(CART_ID_KEY);
    if (!cartId) return;
    dispatch({ type: 'SET_LOADING', loading: true });
    try {
      const cart = await updateCartLine(cartId, lineId, quantity);
      dispatch({ type: 'SET_CART', cart });
    } finally {
      dispatch({ type: 'SET_LOADING', loading: false });
    }
  }, []);

  const removeItem = useCallback(async (lineId: string) => {
    const cartId = localStorage.getItem(CART_ID_KEY);
    if (!cartId) return;
    const cart = await removeFromCart(cartId, lineId);
    dispatch({ type: 'SET_CART', cart });
  }, []);

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        updateItem,
        removeItem,
        openCart: () => dispatch({ type: 'SET_OPEN', open: true }),
        closeCart: () => dispatch({ type: 'SET_OPEN', open: false }),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
