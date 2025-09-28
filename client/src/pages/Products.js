import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    team: searchParams.get('team') || '',
    search: searchParams.get('search') || ''
  });

  useEffect(() => {
    fetchCategories();
    fetchTeams();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (filters.category) queryParams.append('category', filters.category);
      if (filters.team) queryParams.append('team', filters.team);
      if (filters.search) queryParams.append('search', filters.search);
      
      const response = await fetch(`/api/products?${queryParams}`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchTeams = async () => {
    try {
      const response = await fetch('/api/teams');
      const data = await response.json();
      setTeams(data);
    } catch (error) {
      console.error('Error fetching teams:', error);
    }
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // Update URL params
    const newSearchParams = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) newSearchParams.append(k, v);
    });
    setSearchParams(newSearchParams);
  };

  const clearFilters = () => {
    setFilters({ category: '', team: '', search: '' });
    setSearchParams({});
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'maglie': return '👕';
      case 'scarpe': return '👟';
      case 'accessori': return '⚽';
      default: return '🏪';
    }
  };

  return (
    <div className="p-4">
      <div className="container">
        <h1 className="text-center mb-4">Catalogo Prodotti</h1>
        
        {/* Filters */}
        <div className="filters">
          <div className="filters-grid">
            <div className="filter-group">
              <label>Cerca prodotti</label>
              <input
                type="text"
                className="input"
                placeholder="Cerca per nome..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </div>
            
            <div className="filter-group">
              <label>Categoria</label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
              >
                <option value="">Tutte le categorie</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label>Squadra</label>
              <select
                value={filters.team}
                onChange={(e) => handleFilterChange('team', e.target.value)}
              >
                <option value="">Tutte le squadre</option>
                {teams.map(team => (
                  <option key={team} value={team}>{team}</option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <button onClick={clearFilters} className="btn btn-secondary">
                Cancella Filtri
              </button>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex-between mb-3">
          <p className="text-muted">
            {loading ? 'Caricamento...' : `${products.length} prodotti trovati`}
          </p>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center p-4">
            <h3>Nessun prodotto trovato</h3>
            <p>Prova a modificare i filtri di ricerca</p>
            <button onClick={clearFilters} className="btn btn-primary mt-2">
              Mostra Tutti i Prodotti
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <Link 
                key={product.id} 
                to={`/products/${product.id}`} 
                className="product-card"
                style={{ textDecoration: 'none' }}
              >
                <div className="product-image">
                  {getCategoryIcon(product.category)}
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-price">€{product.price}</div>
                  <p className="product-description">{product.description}</p>
                  <div className="flex-between mt-2">
                    {product.team && (
                      <span className="product-team">{product.team}</span>
                    )}
                    <span className={`text-sm ${product.inStock ? 'text-success' : 'text-danger'}`}>
                      {product.inStock ? '✅ Disponibile' : '❌ Esaurito'}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
