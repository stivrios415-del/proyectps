// src/pages/Cart.jsx
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TrashIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { useCartStore } from '../stores/cartStore';
import { useAuthStore } from '../stores/authStore';

export function Cart() {
  const navigate = useNavigate();
  const { items, total, count, isLoading, fetchCart, updateQuantity, removeItem, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => { fetchCart(); }, []);

  const getProductId = (item) => item.product?.id || Number(item.product_id);

  const handleUpdate = async (item, qty) => {
    if (qty < 1) return;
    try { await updateQuantity(getProductId(item), qty); } 
    catch { toast.error('Error al actualizar'); }
  };

  const handleRemove = async (item) => {
    try { await removeItem(getProductId(item)); toast.success('Eliminado'); } 
    catch { toast.error('Error'); }
  };

  const handleClear = async () => {
    try { await clearCart(); toast.success('Carrito vaciado'); } 
    catch { toast.error('Error'); }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) { toast.error('Debes iniciar sesión'); navigate('/login'); return; }
    navigate('/checkout');
  };

  if (!items?.length) {
    return (
      <div className="cart-empty">
        <ShoppingBagIcon className="cart-empty-icon" />
        <h2>Tu carrito está vacío</h2>
        <p>Agrega productos para continuar</p>
        <Link to="/productos" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-flex' }}>Ver productos</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1 className="cart-title">Carrito <span className="cart-count-text">({count} {count === 1 ? 'producto' : 'productos'})</span></h1>
        <button onClick={handleClear} className="cart-clear-btn">Vaciar carrito</button>
      </div>

      <div className="cart-grid">
        <div className="cart-items">
          {items.map((item, index) => (
            <div key={index} className="cart-item">
              <div className="cart-item-image">
                <img src={item.product?.images?.[0] || 'https://via.placeholder.com/90'} alt={item.product?.name} />
              </div>
              <div className="cart-item-info">
                <p className="cart-item-name">{item.product?.name}</p>
                <p className="cart-item-category">{item.product?.category?.name}</p>
                <div className="cart-item-footer">
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => handleUpdate(item, item.quantity - 1)} disabled={isLoading || item.quantity <= 1}>−</button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => handleUpdate(item, item.quantity + 1)} disabled={isLoading}>+</button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    <button className="cart-item-remove" onClick={() => handleRemove(item)}>
                      <TrashIcon style={{ width: 18, height: 18 }} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Resumen</h2>
          <div className="cart-summary-items">
            {items.map((item, index) => (
              <div key={index} className="summary-item">
                <span>{item.product?.name} × {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <hr className="cart-summary-divider" />
          <div className="cart-summary-total">
            <span>Total</span>
            <span>${Number(total).toFixed(2)}</span>
          </div>
          <button onClick={handleCheckout} className="btn btn-primary btn-full" style={{ marginTop: '1rem' }}>
            Proceder al pago
          </button>
          <Link to="/productos" className="cart-continue-link">Continuar comprando</Link>
        </div>
      </div>
    </div>
  );
}