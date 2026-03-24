// src/pages/Products.jsx
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/Product/ProductGrid';

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, categories, loading, search, setSearch, selectedCategory, setSelectedCategory, sortBy, setSortBy, page, setPage, lastPage } = useProducts();

  useEffect(() => {
    const cat = searchParams.get('categoria');
    if (cat) setSelectedCategory(cat);
  }, []);

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    value ? setSearchParams({ categoria: value }) : setSearchParams({});
  };

  return (
    <div className="section">
      <h1 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '1.5rem', color: 'var(--gray-900)' }}>Productos</h1>

      <div className="filters-bar">
        <div className="search-input-wrapper">
          <MagnifyingGlassIcon style={{ width: 18, height: 18 }} />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
        <select value={selectedCategory} onChange={(e) => handleCategoryChange(e.target.value)} className="filter-select">
          <option value="">Todas las categorías</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.slug}>{cat.name}</option>
          ))}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="filter-select">
          <option value="newest">Más nuevos</option>
          <option value="price_asc">Precio: menor a mayor</option>
          <option value="price_desc">Precio: mayor a menor</option>
        </select>
      </div>

      {!loading && (
        <p className="results-count">
          {products.length} producto{products.length !== 1 ? 's' : ''} encontrado{products.length !== 1 ? 's' : ''}
          {search && ` para "${search}"`}
        </p>
      )}

      <ProductGrid products={products} loading={loading} />

      {lastPage > 1 && (
        <div className="pagination">
          <button className="page-nav" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Anterior</button>
          {[...Array(lastPage)].map((_, i) => (
            <button key={i} onClick={() => setPage(i + 1)} className={`page-btn ${page === i + 1 ? 'active' : ''}`}>{i + 1}</button>
          ))}
          <button className="page-nav" onClick={() => setPage(p => Math.min(lastPage, p + 1))} disabled={page === lastPage}>Siguiente</button>
        </div>
      )}
    </div>
  );
}