"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Armor {
  armor_id: number;
  name: string;
  description: string;
  price: number;
  brand_id: number;
  category_id: number;
  brand_name: string;
  category_name: string;
  stock: number;
  image_url: string;
}

interface CartItem {
  product: Armor;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addItem: (product: Armor) => void;
  removeItem: (armor_id: number) => void;
  updateQuantity: (armor_id: number, quantity: number) => void;
  clearCart: () => void;
  totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addItem = (product: Armor) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.armor_id === product.armor_id);
      if (existing) {
        return prev.map((item) =>
          item.product.armor_id === product.armor_id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  const removeItem = (armor_id: number) => {
    setCartItems((prev) => prev.filter((item) => item.product.armor_id !== armor_id));
  };

  const updateQuantity = (armor_id: number, quantity: number) => {
    if (quantity < 1) return; // ป้องกันจำนวนติดลบ
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.armor_id === armor_id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCartItems([]);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ cartItems, addItem, removeItem, updateQuantity, clearCart, totalAmount }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
