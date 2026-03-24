
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCartIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { getProduct } from '../services/api';
import { useCartStore } from '../stores/cartStore';

export function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem, isLoading } = useCartStore();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    getProduct(slug)
      .then(({ data }) => setProduct(data.product || data))
      .catch(() => { toast.error('Producto no encontrado'); navigate('/productos'); })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = async () => {
    try {
      await addItem(product.id, quantity);
      toast.success(`${product.name} agregado al carrito`);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al agregar');
    }
  };

  if (loading) {
    return (
      <div className="product-detail-page">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          <div className="skeleton" style={{ aspectRatio: '1', borderRadius: 12 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="skeleton" style={{ height: 32, width: '75%', borderRadius: 8 }} />
            <div className="skeleton" style={{ height: 24, width: '40%', borderRadius: 8 }} />
            <div className="skeleton" style={{ height: 80, borderRadius: 8 }} />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const hasDiscount = product.sale_price && product.sale_price < product.price;
  const finalPrice = product.sale_price || product.price;
  const discount = hasDiscount ? Math.round((1 - product.sale_price / product.price) * 100) : null;
  const images = product.images?.length ? product.images : ['https://via.placeholder.com/500'];

  return (
    <div className="product-detail-page">
      <button onClick={() => navigate(-1)} className="back-btn">
        <ArrowLeftIcon style={{ width: 18, height: 18 }} /> Volver
      </button>

      <div className="product-detail-grid">
        <div className="product-detail-images">
          <div className="product-main-image">
            <img src={images[selectedImage]} alt={product.name} />
          </div>
          {images.length > 1 && (
            <div className="product-thumbnails">
              {images.map((img, i) => (
                <div key={i} className={`product-thumbnail ${selectedImage === i ? 'active' : ''}`} onClick={() => setSelectedImage(i)}>
                  <img src={img} alt="" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="product-detail-info animate-fadeInUp">
          {product.category && <p className="product-detail-category">{product.category.name}</p>}
          <h1 className="product-detail-name">{product.name}</h1>

          <div className="product-detail-price">
            <span className="price-main">${Number(finalPrice).toFixed(2)}</span>
            {hasDiscount && <>
              <span className="price-strikethrough">${Number(product.price).toFixed(2)}</span>
              <span className="price-discount-badge">-{discount}%</span>
            </>}
          </div>

          <div>
            {product.stock > 0 ? (
              <span className="stock-indicator stock-in">
                <span className="stock-dot" /> {product.stock} en stock
              </span>
            ) : (
              <span className="stock-indicator stock-out">
                <span className="stock-dot" /> Agotado
              </span>
            )}
          </div>

          {product.description && <p className="product-detail-desc">{product.description}</p>}

          {product.stock > 0 && (
            <>
              <div className="quantity-selector">
                <span className="quantity-label">Cantidad:</span>
                <div className="quantity-control">
                  <button className="quantity-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                  <span className="quantity-value">{quantity}</span>
                  <button className="quantity-btn" onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}>+</button>
                </div>
              </div>
              <button onClick={handleAddToCart} disabled={isLoading} className="btn btn-primary btn-full btn-lg">
                <ShoppingCartIcon style={{ width: 20, height: 20 }} />
                {isLoading ? 'Agregando...' : 'Agregar al carrito'}
              </button>
            </>
          )}

          {product.sku && <p className="product-sku">SKU: {product.sku}</p>}
        </div>
      </div>
    </div>
  );
}