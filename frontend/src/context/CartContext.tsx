'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type CartProduct = {
  _id: string;
  name: string;
  unit?: string;
  wholesalePrice?: number;
  retailPrice?: number;
  purchasePrice?: number;
  stock?: number;
  weightPerPackage?: number;
};

export type CartLine = {
  product: CartProduct;
  quantity: number;
  unitPrice: number;
};

type CartContextType = {
  lines: CartLine[];
  add: (product: CartProduct, qty?: number) => void;
  setQty: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  totalQty: number;
  totalAmount: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

function priceOf(p: CartProduct) {
  return p.wholesalePrice || p.retailPrice || p.purchasePrice || 0;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const add = useCallback((product: CartProduct, qty = 1) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.product._id === product._id);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], quantity: next[i].quantity + qty };
        return next;
      }
      return [...prev, { product, quantity: qty, unitPrice: priceOf(product) }];
    });
  }, []);

  const setQty = useCallback((productId: string, quantity: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.product._id === productId ? { ...l, quantity } : l))
        .filter((l) => l.quantity > 0),
    );
  }, []);

  const remove = useCallback((productId: string) => {
    setLines((prev) => prev.filter((l) => l.product._id !== productId));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const totalQty = useMemo(() => lines.reduce((s, l) => s + l.quantity, 0), [lines]);
  const totalAmount = useMemo(
    () => lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0),
    [lines],
  );

  const value = useMemo(
    () => ({ lines, add, setQty, remove, clear, totalQty, totalAmount }),
    [lines, add, setQty, remove, clear, totalQty, totalAmount],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
