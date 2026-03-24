// src/pages/Checkout.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPinIcon, CreditCardIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { useCartStore } from '../stores/cartStore';
import { useAuthStore } from '../stores/authStore';
import { createOrder } from '../services/api';

export function Checkout() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCartStore();
  const { isAuthenticated, user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ shipping_address: '', payment_method: 'cash' });

  useEffect(() => {
    if (!isAuthenticated) { toast.error('Debes iniciar sesión'); navigate('/login'); }
    if (!items?.length) navigate('/carrito');
  }, [isAuthenticated, items]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.shipping_address.trim()) { toast.error('Ingresa tu dirección'); return; }
    
    const orderItems = items.map(item => ({
      product_id: item.product?.id || Number(item.product_id),
      quantity: Number(item.quantity),
    }));

    console.log('Enviando items:', orderItems);

    if (orderItems.some(i => !i.product_id || isNaN(i.product_id))) {
      toast.error('Error con los productos del carrito');
      return;
    }

    setLoading(true);
    try {
      await createOrder({
        shipping_address: form.shipping_address,
        payment_method: form.payment_method,
        items: orderItems,
      });
      await clearCart();
      toast.success('¡Pedido realizado exitosamente!');
      navigate('/pedidos');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al procesar el pedido');
    } finally {
      setLoading(false);
    }
  };

  if (!items?.length) return null;

  const paymentMethods = [
    { value: 'cash', label: 'Efectivo al recibir', emoji: '💵' },
    { value: 'card', label: 'Tarjeta de crédito/débito', emoji: '💳' },
    { value: 'transfer', label: 'Transferencia bancaria', emoji: '🏦' },
  ];

  return (
    <div className="checkout-page">
      <h1 className="checkout-title">Finalizar compra</h1>
      <div className="checkout-grid">
        <div className="checkout-form-section">
          <div className="checkout-card">
            <h2 className="checkout-card-title">
              <CheckCircleIcon style={{ width: 20, height: 20 }} /> Datos de contacto
            </h2>
            <div className="user-info-box">
              <p>{user?.name}</p>
              <p>{user?.email}</p>
            </div>
          </div>

          <div className="checkout-card">
            <h2 className="checkout-card-title">
              <MapPinIcon style={{ width: 20, height: 20 }} /> Dirección de envío
            </h2>
            <textarea
              value={form.shipping_address}
              onChange={(e) => setForm({ ...form, shipping_address: e.target.value })}
              required
              rows={3}
              placeholder="Calle, número, colonia, ciudad..."
              className="checkout-textarea"
            />
          </div>

          <div className="checkout-card">
            <h2 className="checkout-card-title">
              <CreditCardIcon style={{ width: 20, height: 20 }} /> Método de pago
            </h2>
            <div className="payment-options">
              {paymentMethods.map((m) => (
                <label key={m.value} className={`payment-option ${form.payment_method === m.value ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="payment_method"
                    value={m.value}
                    checked={form.payment_method === m.value}
                    onChange={(e) => setForm({ ...form, payment_method: e.target.value })}
                  />
                  <span className="payment-emoji">{m.emoji}</span>
                  <span className="payment-label">{m.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="checkout-summary">
          <h2>Resumen del pedido</h2>
          <div className="checkout-items">
            {items.map((item, i) => (
              <div key={i} className="checkout-item">
                <div className="checkout-item-img">
                  <img
                    src={item.product?.images?.[0] || 'https://via.placeholder.com/44'}
                    alt={item.product?.name}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p className="checkout-item-name">{item.product?.name}</p>
                  <p className="checkout-item-qty">Cant: {item.quantity}</p>
                </div>
                <span className="checkout-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className="checkout-totals">
            <div className="checkout-total-row">
              <span>Subtotal</span>
              <span>${Number(total).toFixed(2)}</span>
            </div>
            <div className="checkout-total-row shipping">
              <span>Envío</span>
              <span>Gratis</span>
            </div>
          </div>
          <div className="checkout-grand-total">
            <span>Total</span>
            <span>${Number(total).toFixed(2)}</span>
          </div>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="btn btn-primary btn-full"
            style={{ marginTop: '1.25rem' }}
          >
            {loading ? 'Procesando...' : `Confirmar pedido — $${Number(total).toFixed(2)}`}
          </button>
        </div>
      </div>
    </div>
  );
}