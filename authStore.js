// src/stores/authStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import * as api from '../services/api';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const { data } = await api.login(credentials);
          localStorage.setItem('token', data.token);
          set({ user: data.user, isAuthenticated: true, isLoading: false });
          return true;
        } catch (error) {
          set({ 
            error: error.response?.data?.error || 'Error al iniciar sesión', 
            isLoading: false 
          });
          return false;
        }
      },

      register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const { data } = await api.register(userData);
          localStorage.setItem('token', data.token);
          set({ user: data.user, isAuthenticated: true, isLoading: false });
          return true;
        } catch (error) {
          set({ 
            error: error.response?.data?.message || 'Error al registrarse', 
            isLoading: false 
          });
          return false;
        }
      },

      logout: async () => {
        try {
          await api.logout();
        } catch (e) {
          console.error(e);
        }
        localStorage.removeItem('token');
        set({ user: null, isAuthenticated: false });
      },

      checkAuth: async () => {
        const token = localStorage.getItem('token');
        if (!token) return;
        
        try {
          const { data } = await api.getUser();
          set({ user: data, isAuthenticated: true });
        } catch {
          localStorage.removeItem('token');
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);