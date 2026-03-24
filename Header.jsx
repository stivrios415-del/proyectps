// src/components/Layout/Header.jsx
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCartIcon, UserIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useCartStore } from '../../stores/cartStore';
import { useAuthStore } from '../../stores/authStore';
import { useState } from 'react';

export default function Header() {
  const { count } = useCartStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex lg:flex-1">
            <Link to="/" className="-m-1.5 p-1.5 text-2xl font-bold text-primary-600">
              MiTienda
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex lg:gap-x-8">
            <Link to="/" className="text-sm font-semibold text-gray-900 hover:text-primary-600">
              Inicio
            </Link>
            <Link to="/products" className="text-sm font-semibold text-gray-900 hover:text-primary-600">
              Productos
            </Link>
            {isAuthenticated && (
              <Link to="/orders" className="text-sm font-semibold text-gray-900 hover:text-primary-600">
                Mis Pedidos
              </Link>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-1 items-center justify-end gap-x-4">
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-primary-600">
              <ShoppingCartIcon className="h-6 w-6" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-x-4">
                <span className="text-sm text-gray-700 hidden sm:block">{user?.name}</span>
                <button 
                  onClick={handleLogout}
                  className="text-sm font-semibold text-gray-900 hover:text-primary-600"
                >
                  Salir
                </button>
              </div>
            ) : (
              <Link to="/login" className="text-sm font-semibold text-gray-900 hover:text-primary-600">
                Iniciar Sesión
              </Link>
            )}

            {/* Mobile menu button */}
            <button 
              className="lg:hidden p-2 text-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <div className="flex flex-col gap-y-2">
              <Link to="/" className="px-3 py-2 text-base font-semibold text-gray-900">Inicio</Link>
              <Link to="/products" className="px-3 py-2 text-base font-semibold text-gray-900">Productos</Link>
              {isAuthenticated && (
                <Link to="/orders" className="px-3 py-2 text-base font-semibold text-gray-900">Mis Pedidos</Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}