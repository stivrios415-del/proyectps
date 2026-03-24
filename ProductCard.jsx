// src/components/Product/ProductCard.jsx
import { Link } from 'react-router-dom';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import { useCartStore } from '../../stores/cartStore';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addItem, isLoading } = useCartStore();
  const hasDiscount = product.sale_price && product.sale_price < product.price;
  const finalPrice = product.sale_price || product.price;
  const discount = hasDiscount
    ? Math.round((1 - product.sale_price / product.price) * 100)
    : null;

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await addItem(product.id, 1);
      toast.success('Agregado al carrito');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al agregar al carrito');
    }
  };

  return (
    <div className="product-card">
      <Link to={`/producto/${product.slug}`}>
        <div className="product-card-image">
          <img
            src={product.images?.[0] || 'https://via.placeholder.com/300x300?text=Producto'}
            alt={product.name}
          />
          {hasDiscount && (
            <span className="product-badge">-{discount}%</span>
          )}
        </div>

        <div className="product-card-body">
          {product.category && (
            <p className="product-category">{product.category.name}</p>
          )}
          <h3 className="product-name">{product.name}</h3>

          <div className="product-footer">
            <div className="product-price">
              <span className="price-current">${Number(finalPrice).toFixed(2)}</span>
              {hasDiscount && (
                <span className="price-old">${Number(product.price).toFixed(2)}</span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0 || isLoading}
              className="product-add-btn"
            >
              <ShoppingCartIcon style={{ width: 18, height: 18 }} />
            </button>
          </div>

          {product.stock === 0 && (
            <p className="product-out-of-stock">Agotado</p>
          )}
        </div>
      </Link>
    </div>
  );
}