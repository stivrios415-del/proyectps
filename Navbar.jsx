// src/components/common/Navbar.jsx
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShoppingCartIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  ClipboardDocumentListIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { useCartStore } from '../../stores/cartStore';
import { useAuthStore } from '../../stores/authStore';

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const { count } = useCartStore();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    toast.success('Sesión cerrada');
    navigate('/');
    setUserMenuOpen(false);
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          🛍️ TiendaOnline
        </Link>

        {/* Links desktop */}
        <div className="navbar-links">
          <Link to="/" className={`navbar-link ${isActive('/')}`}>Inicio</Link>
          <Link to="/productos" className={`navbar-link ${isActive('/productos')}`}>Productos</Link>
        </div>

        {/* Acciones desktop */}
        <div className="navbar-actions">
          {/* Carrito */}
          <Link to="/carrito" className="navbar-cart-btn">
            <ShoppingCartIcon />
            {count > 0 && (
              <span className="cart-badge">{count > 9 ? '9+' : count}</span>
            )}
          </Link>

          {/* Usuario */}
          {isAuthenticated ? (
            <div style={{ position: 'relative' }}>
              <button
                className="navbar-user-btn"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <UserIcon />
                <span style={{ maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user?.name}
                </span>
              </button>
              {userMenuOpen && (
                <div className="user-dropdown">
                  <Link
                    to="/pedidos"
                    className="user-dropdown-item"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <ClipboardDocumentListIcon style={{ width: 16, height: 16 }} />
                    Mis pedidos
                  </Link>
                  <button className="user-dropdown-item danger" onClick={handleLogout}>
                    <ArrowRightOnRectangleIcon style={{ width: 16, height: 16 }} />
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="navbar-auth-btns">
              <Link to="/login" className="btn-ghost">Iniciar sesión</Link>
              <Link to="/registro" className="btn btn-primary btn-sm">Registrarse</Link>
            </div>
          )}

          {/* Hamburger mobile */}
          <button className="navbar-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <XMarkIcon /> : <Bars3Icon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="navbar-mobile-menu">
          <Link to="/" className={`navbar-link ${isActive('/')}`} onClick={() => setMenuOpen(false)}>Inicio</Link>
          <Link to="/productos" className={`navbar-link ${isActive('/productos')}`} onClick={() => setMenuOpen(false)}>Productos</Link>
          <Link to="/carrito" className="navbar-link" onClick={() => setMenuOpen(false)}>Carrito {count > 0 && `(${count})`}</Link>
          {isAuthenticated ? (
            <>
              <Link to="/pedidos" className="navbar-link" onClick={() => setMenuOpen(false)}>Mis pedidos</Link>
              <button className="navbar-link" style={{ textAlign: 'left', color: 'var(--danger)' }} onClick={handleLogout}>Cerrar sesión</button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link" onClick={() => setMenuOpen(false)}>Iniciar sesión</Link>
              <Link to="/registro" className="navbar-link" onClick={() => setMenuOpen(false)}>Registrarse</Link>
            </>
          )}
        </div>
      )}

      {userMenuOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 40 }} onClick={() => setUserMenuOpen(false)} />
      )}
    </nav>
  );
}