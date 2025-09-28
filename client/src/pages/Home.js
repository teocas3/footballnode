import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const products = await response.json();
      // Get first 4 products as featured
      setFeaturedProducts(products.slice(0, 4));
    } catch (error) {
      console.error('Error fetching featured products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>⚽ Benvenuto nel Football Portal</h1>
          <p>Scopri la collezione ufficiale di maglie, scarpe e accessori delle tue squadre del cuore</p>
          <div className="hero-cta">
            <Link to="/products" className="btn btn-primary">
              Esplora Prodotti
            </Link>
            <Link to="/products?category=maglie" className="btn btn-secondary">
              Maglie Ufficiali
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="p-4">
        <div className="container">
          <h2 className="text-center mb-4">Categorie Principali</h2>
          <div className="grid grid-3">
            <Link to="/products?category=maglie" className="card text-center">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>👕</div>
              <h3>Maglie Ufficiali</h3>
              <p>Maglie delle squadre più famose del mondo</p>
            </Link>
            
            <Link to="/products?category=scarpe" className="card text-center">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>👟</div>
              <h3>Scarpe da Calcio</h3>
              <p>Scarpe professionali per ogni tipo di terreno</p>
            </Link>
            
            <Link to="/products?category=accessori" className="card text-center">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚽</div>
              <h3>Accessori</h3>
              <p>Palloni, sciarpe, guanti e molto altro</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="p-4">
        <div className="container">
          <h2 className="text-center mb-4">Prodotti in Evidenza</h2>
          
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="products-grid">
              {featuredProducts.map(product => (
                <Link 
                  key={product.id} 
                  to={`/products/${product.id}`} 
                  className="product-card"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="product-image">
                    {product.category === 'maglie' ? '👕' : 
                     product.category === 'scarpe' ? '👟' : '⚽'}
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <div className="product-price">€{product.price}</div>
                    <p className="product-description">{product.description}</p>
                    {product.team && (
                      <span className="product-team">{product.team}</span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
          
          <div className="text-center mt-4">
            <Link to="/products" className="btn btn-primary">
              Vedi Tutti i Prodotti
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="p-4" style={{ background: '#f8fafc' }}>
        <div className="container">
          <h2 className="text-center mb-4">Perché Scegliere Football Portal?</h2>
          <div className="grid grid-3">
            <div className="card text-center">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🚚</div>
              <h3>Spedizione Gratuita</h3>
              <p>Spedizione gratuita per ordini superiori a €50</p>
            </div>
            
            <div className="card text-center">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
              <h3>Prodotti Ufficiali</h3>
              <p>Solo prodotti originali e certificati</p>
            </div>
            
            <div className="card text-center">
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔄</div>
              <h3>Reso Facile</h3>
              <p>30 giorni per cambiare idea</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
