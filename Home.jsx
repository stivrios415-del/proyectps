// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { ArrowRightIcon, SparklesIcon, ShieldCheckIcon, TruckIcon } from '@heroicons/react/24/outline';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/Product/ProductGrid';

export function Home() {
  const { featured, categories, loading } = useProducts();

  return (
    <div>
      <section className="hero">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-content">
          <div className="hero-badge">🛍️ Bienvenido a nuestra tienda</div>
          <h1>Encuentra lo que<br /><span>necesitas</span></h1>
          <p>Los mejores productos al mejor precio, con envío rápido a todo el país.</p>
          <div className="hero-btns">
            <Link to="/productos" className="btn-hero-primary">
              Ver productos
              <ArrowRightIcon style={{ width: 18, height: 18 }} />
            </Link>
            <Link to="/registro" className="btn-hero-secondary">Crear cuenta gratis</Link>
          </div>
        </div>
      </section>

      <section className="features-bar">
        <div className="features-bar-inner">
          <div className="feature-item">
            <div className="feature-icon"><TruckIcon style={{ width: 20, height: 20 }} /></div>
            <div className="feature-text"><h4>Envío gratis</h4><p>En pedidos mayores a $50</p></div>
          </div>
          <div className="feature-item">
            <div className="feature-icon"><ShieldCheckIcon style={{ width: 20, height: 20 }} /></div>
            <div className="feature-text"><h4>Compra segura</h4><p>Pagos protegidos 100%</p></div>
          </div>
          <div className="feature-item">
            <div className="feature-icon"><SparklesIcon style={{ width: 20, height: 20 }} /></div>
            <div className="feature-text"><h4>Calidad garantizada</h4><p>Devoluciones sin costo</p></div>
          </div>
        </div>
      </section>

      {categories.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Categorías</h2>
          </div>
          <div className="categories-list">
            {categories.map((cat) => (
              <Link key={cat.id} to={`/productos?categoria=${cat.slug}`} className="category-chip">{cat.name}</Link>
            ))}
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <h2 className="section-title">Productos destacados</h2>
          <Link to="/productos" className="section-link">
            Ver todos <ArrowRightIcon style={{ width: 16, height: 16 }} />
          </Link>
        </div>
        <ProductGrid products={featured} loading={loading} />
      </section>
    </div>
  );
}