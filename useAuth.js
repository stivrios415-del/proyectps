import { useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
 
export function useAuth() {
  const { user, isAuthenticated, isLoading, error, login, register, logout, checkAuth } = useAuthStore();
 
  useEffect(() => {
    checkAuth();
  }, []);
 
  return { user, isAuthenticated, isLoading, error, login, register, logout };
}
 