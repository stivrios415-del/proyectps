// src/stores/cartStore.js
import { create } from 'zustand';
import * as api from '../services/api';

export const useCartStore = create((set, get) => ({
  items: [],
  total: 0,
  count: 0,
  isLoading: false,

  fetchCart: async () => {
    try {
      const { data } = await api.getCart();
      set({ 
        items: data.items, 
        total: data.total, 
        count: data.count 
      });
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  },

  addItem: async (productId, quantity = 1) => {
    set({ isLoading: true });
    try {
      await api.addToCart({ product_id: productId, quantity });
      await get().fetchCart();
    } catch (error) {
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updateQuantity: async (productId, quantity) => {
    try {
      await api.updateCartItem(productId, quantity);
      await get().fetchCart();
    } catch (error) {
      throw error;
    }
  },

  removeItem: async (productId) => {
    try {
      await api.removeFromCart(productId);
      await get().fetchCart();
    } catch (error) {
      throw error;
    }
  },

  clearCart: async () => {
    try {
      await api.clearCart();
      set({ items: [], total: 0, count: 0 });
    } catch (error) {
      throw error;
    }
  },
}));