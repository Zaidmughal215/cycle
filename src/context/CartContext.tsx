import { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  color: string;
  colorName: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string, color: string) => void;
  updateQuantity: (id: string, color: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  triggerFlyAnimation: (startRect: DOMRect, imageUrl: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [flyAnimation, setFlyAnimation] = useState<{
    active: boolean;
    startX: number;
    startY: number;
    imageUrl: string;
  }>({ active: false, startX: 0, startY: 0, imageUrl: '' });

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id && i.color === item.color);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.color === item.color
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((id: string, color: string) => {
    setItems((prev) => prev.filter((i) => !(i.id === id && i.color === color)));
  }, []);

  const updateQuantity = useCallback((id: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => !(i.id === id && i.color === color)));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.id === id && i.color === color ? { ...i, quantity } : i
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const triggerFlyAnimation = useCallback((startRect: DOMRect, imageUrl: string) => {
    setFlyAnimation({
      active: true,
      startX: startRect.left + startRect.width / 2,
      startY: startRect.top + startRect.height / 2,
      imageUrl,
    });
    setTimeout(() => setFlyAnimation((prev) => ({ ...prev, active: false })), 1200);
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        triggerFlyAnimation,
      }}
    >
      {children}
      <AnimatePresence>
        {flyAnimation.active && (
          <FlyingItem
            startX={flyAnimation.startX}
            startY={flyAnimation.startY}
            imageUrl={flyAnimation.imageUrl}
          />
        )}
      </AnimatePresence>
    </CartContext.Provider>
  );
}

function FlyingItem({
  startX,
  startY,
  imageUrl,
}: {
  startX: number;
  startY: number;
  imageUrl: string;
}) {
  const [endPos, setEndPos] = useState<{ x: number; y: number } | null>(null);

  // Find cart icon position
  const findCartIcon = () => {
    const cartBtn = document.querySelector('[data-cart-icon]');
    if (cartBtn) {
      const rect = cartBtn.getBoundingClientRect();
      setEndPos({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    }
  };

  // Use requestAnimationFrame to find cart after render
  requestAnimationFrame(() => {
    if (!endPos) findCartIcon();
  });

  if (!endPos) {
    // Fallback - try to calculate immediately
    const cartBtn = document.querySelector('[data-cart-icon]');
    if (!cartBtn) return null;
    const rect = cartBtn.getBoundingClientRect();
    const targetX = rect.left + rect.width / 2;
    const targetY = rect.top + rect.height / 2;

    return (
      <motion.div
        initial={{ x: startX - 40, y: startY - 40, scale: 1, opacity: 1 }}
        animate={{
          x: targetX - 40,
          y: targetY - 40,
          scale: 0.2,
          opacity: 0,
        }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed z-[9999] pointer-events-none"
        style={{ top: 0, left: 0 }}
      >
        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-veloce-accent shadow-2xl shadow-veloce-accent/30">
          <img src={imageUrl} alt="" className="w-full h-full object-cover" />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ x: startX - 40, y: startY - 40, scale: 1, opacity: 1 }}
      animate={{
        x: endPos.x - 40,
        y: endPos.y - 40,
        scale: 0.2,
        opacity: 0,
      }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed z-[9999] pointer-events-none"
      style={{ top: 0, left: 0 }}
    >
      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-veloce-accent shadow-2xl shadow-veloce-accent/30">
        <img src={imageUrl} alt="" className="w-full h-full object-cover" />
      </div>
    </motion.div>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
