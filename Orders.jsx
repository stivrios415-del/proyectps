// src/pages/Orders.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ClipboardDocumentListIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { getOrders } from '../services/api';
import { useAuthStore } from '../stores/authStore';
import api from '../services/api';

const STATUS = {
  pending:    { label: 'Pendiente',   cls: 'status-pending' },
  processing: { label: 'Procesando',  cls: 'status-processing' },
  shipped:    { label: 'Enviado',     cls: 'status-shipped' },
  delivered:  { label: 'Entregado',   cls: 'status-delivered' },
  cancelled:  { label: 'Cancelado',   cls: 'status-cancelled' },
};

function OrderCard({ order, onConfirmReceived }) {
  const [open, setOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const status = STATUS[order.status] || STATUS.pending;

  const handleConfirm = async () => {
    setConfirming(true);
    try {
      await onConfirmReceived(order.id);
      toast.success('¡Pedido confirmado como recibido!');
    } catch {
      toast.error('Error al confirmar el pedido');
    } finally {
      setConfirming(false);
    }
  };

  return (
    <div className="order-card">
      <div className="order-card-header" onClick={() => setOpen(!open)}>
        <div className="order-card-left">
          <div>
            <p className="order-number">{order.order_number}</p>
            <p className="order-date">
              {new Date(order.created_at).toLocaleDateString('es-ES', {
                year: 'numeric', month: 'long', day: 'numeric'
              })}
            </p>
          </div>
          <span className={`order-status ${status.cls}`}>{status.label}</span>
        </div>
        <div className="order-card-right">
          <span className="order-total">${Number(order.total).toFixed(2)}</span>
          <svg className={`order-chevron ${open ? 'open' : ''}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>

      {open && (
        <div className="order-card-body">
          <div className="order-meta">
            <div className="order-meta-item">
              <p>Dirección de envío</p>
              <p>{order.shipping_address}</p>
            </div>
            <div className="order-meta-item">
              <p>Método de pago</p>
              <p style={{ textTransform: 'capitalize' }}>{order.payment_method}</p>
            </div>
          </div>

          {order.items?.length > 0 && (
            <div className="order-products">
              {order.items.map((item, i) => (
                <div key={i} className="order-product-item">
                  <div className="order-product-img">
                    <img src={item.product?.images?.[0] || 'https://via.placeholder.com/40'} alt={item.product?.name} />
                  </div>
                  <span className="order-product-name">{item.product?.name || `Producto #${item.product_id}`}</span>
                  <span className="order-product-qty">×{item.quantity}</span>
                  <span className="order-product-price">${(item.quantity * item.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}

          {/* Botón confirmar recibido - solo si está en shipped o processing */}
          {(order.status === 'shipped' || order.status === 'processing' || order.status === 'pending') && (
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--gray-100)' }}>
              <button
                onClick={handleConfirm}
                disabled={confirming}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: 'linear-gradient(135deg, var(--success), #059669)',
                  color: 'white',
                  border: 'none',
                  padding: '0.6rem 1.25rem',
                  borderRadius: 'var(--radius)',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: confirming ? 'not-allowed' : 'pointer',
                  opacity: confirming ? 0.7 : 1,
                  transition: 'var(--transition)',
                  boxShadow: '0 4px 12px rgba(16,185,129,0.3)',
                }}
              >
                ✅ {confirming ? 'Confirmando...' : 'Confirmar que lo recibí'}
              </button>
              <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginTop: '0.4rem' }}>
                ¿Ya recibiste tu pedido? Confírmalo aquí.
              </p>
            </div>
          )}

          {order.status === 'delivered' && (
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--gray-100)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.2rem' }}>✅</span>
              <p style={{ fontSize: '0.875rem', color: 'var(--success)', fontWeight: 600 }}>
                Pedido confirmado como recibido
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function Orders() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login'); return; }
    fetchOrders();
  }, [isAuthenticated]);

  const fetchOrders = () => {
    getOrders()
      .then(({ data }) => setOrders(Array.isArray(data) ? data : data.data || []))
      .catch(() => toast.error('Error al cargar pedidos'))
      .finally(() => setLoading(false));
  };

  const handleConfirmReceived = async (orderId) => {
    await api.patch(`/orders/${orderId}/received`);
    // Actualizar el estado localmente
    setOrders(prev => prev.map(o =>
      o.id === orderId ? { ...o, status: 'delivered' } : o
    ));
  };

  if (loading) {
    return (
      <div className="orders-page">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="skeleton" style={{ height: 80, borderRadius: 12, marginBottom: '1rem' }} />
        ))}
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1 className="orders-title">Mis pedidos</h1>
      {orders.length === 0 ? (
        <div className="orders-empty">
          <ClipboardDocumentListIcon className="orders-empty-icon" />
          <h2>No tienes pedidos aún</h2>
          <p>¡Explora nuestra tienda y haz tu primer pedido!</p>
          <Link to="/productos" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-flex' }}>
            Ver productos
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} onConfirmReceived={handleConfirmReceived} />
          ))}
        </div>
      )}
    </div>
  );
}