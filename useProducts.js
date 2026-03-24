// src/hooks/useProducts.js
import { useState, useEffect, useCallback } from 'react';
import { getProducts, getCategories, getFeaturedProducts } from '../services/api';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  useEffect(() => {
    getCategories()
      .then(({ data }) => {
        setCategories(Array.isArray(data) ? data : data.data || []);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    getFeaturedProducts()
      .then(({ data }) => {
        setFeatured(Array.isArray(data) ? data : data.data || []);
      })
      .catch(console.error);
  }, []);

  const fetchProducts = useCallback(async () => {
  setLoading(true);
  setError(null);
  try {
    const params = {
      page,
      ...(search && { search }),
      ...(selectedCategory && { category: selectedCategory }),
      ...(sortBy && { sort: sortBy }),
    };
    const response = await getProducts(params);
    const data = response.data;
    setProducts(data.data || []);
    setLastPage(data.last_page || 1);
  } catch (err) {
    setError('Error al cargar los productos');
    console.error(err);
  } finally {
    setLoading(false);
  }
}, [search, selectedCategory, sortBy, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearch = (value) => { setSearch(value); setPage(1); };
  const handleCategory = (value) => { setSelectedCategory(value); setPage(1); };
  const handleSort = (value) => { setSortBy(value); setPage(1); };

  return {
    products, categories, featured, loading, error,
    search, selectedCategory, sortBy, page, lastPage,
    setSearch: handleSearch,
    setSelectedCategory: handleCategory,
    setSortBy: handleSort,
    setPage,
    refetch: fetchProducts,
  };
}