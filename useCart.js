import { useEffect } from 'react';
import { useCartStore } from '../stores/cartStore';
import { useAuthStore } from '../stores/authStore';
 
export function useCart() {
  const { items, total, count, isLoading, fetchCart, addItem, updateQuantity, removeItem, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
 
  useEffect(() => {
    fetchCart();
  }, [isAuthenticated]);
 
  return { items, total, count, isLoading, addItem, updateQuantity, removeItem, clearCart, fetchCart };
}
 