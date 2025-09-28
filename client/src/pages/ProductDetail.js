import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const ProductDetail = ({ user, onCartUpdate }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${id}`);
      if (response.ok) {
        const data = await response.json();
        setProduct(data);
        setSelectedSize(data.sizes[0] || '');
      } else {
        setMessage('Prodotto non trovato');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      setMessage('Errore nel caricamento del prodotto');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!selectedSize) {
      setMessage('Seleziona una taglia');
      return;
    }

    setAddingToCart(true);
    setMessage('');

    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
          productId: product.id,
          quantity: quantity,
          size: selectedSize
        }),
      });

      if (response.ok) {
        setMessage('✅ Prodotto aggiunto al carrello!');
        onCartUpdate();
      } else {
        const error = await response.json();
        setMessage(`❌ ${error.message}`);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      setMessage('❌ Errore nell\'aggiunta al carrello');
    } finally {
      setAddingToCart(false);
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'maglie': return '👕';
      case 'scarpe': return '👟';
      case 'accessori': return '⚽';
      default: return '🏪';
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container p-4">
        <div className="text-center">
          <h2>Prodotto non trovato</h2>
          <p>{message}</p>
          <Link to="/products" className="btn btn-primary">
            Torna ai Prodotti
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container p-4">
      {/* Breadcrumb */}
      <nav className="mb-3">
        <Link to="/" className="text-primary">Home</Link>
        {' > '}
        <Link to="/products" className="text-primary">Prodotti</Link>
        {' > '}
        <span>{product.name}</span>
      </nav>

      <div className="grid grid-2" style={{ gap: '48px' }}>
        {/* Product Image */}
        <div className="card">
          <div 
            className="product-image" 
            style={{ 
              height: '400px', 
              fontSize: '120px',
              background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)'
            }}
          >
            {getCategoryIcon(product.category)}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="card">
            <h1 className="mb-2">{product.name}</h1>
            
            {product.team && (
              <div className="mb-2">
                <span className="product-team" style={{ fontSize: '16px', padding: '8px 12px' }}>
                  {product.team}
                </span>
              </div>
            )}
            
            <div className="product-price mb-3" style={{ fontSize: '32px' }}>
              €{product.price}
            </div>
            
            <p className="mb-4" style={{ fontSize: '16px', lineHeight: '1.6' }}>
              {product.description}
            </p>
            
            <div className={`mb-3 ${product.inStock ? 'text-success' : 'text-danger'}`}>
              {product.inStock ? '✅ Disponibile' : '❌ Esaurito'}
            </div>

            {product.inStock && (
              <div>
                {/* Size Selection */}
                <div className="mb-3">
                  <label className="mb-2" style={{ display: 'block', fontWeight: '500' }}>
                    Taglia:
                  </label>
                  <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`btn ${selectedSize === size ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ minWidth: '60px' }}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity Selection */}
                <div className="mb-3">
                  <label className="mb-2" style={{ display: 'block', fontWeight: '500' }}>
                    Quantità:
                  </label>
                  <div className="flex gap-2" style={{ alignItems: 'center' }}>
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="btn btn-secondary"
                      style={{ width: '40px', height: '40px' }}
                    >
                      -
                    </button>
                    <span style={{ 
                      padding: '8px 16px', 
                      border: '2px solid #e2e8f0', 
                      borderRadius: '8px',
                      minWidth: '60px',
                      textAlign: 'center'
                    }}>
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="btn btn-secondary"
                      style={{ width: '40px', height: '40px' }}
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={addToCart}
                  disabled={addingToCart || !selectedSize}
                  className="btn btn-success"
                  style={{ width: '100%', marginBottom: '16px' }}
                >
                  {addingToCart ? 'Aggiungendo...' : '🛒 Aggiungi al Carrello'}
                </button>

                {/* Message */}
                {message && (
                  <div className={`p-3 rounded ${message.includes('✅') ? 'bg-success text-white' : 'bg-danger text-white'}`}>
                    {message}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="card mt-3">
            <h3 className="mb-3">Dettagli Prodotto</h3>
            <div className="grid" style={{ gap: '16px' }}>
              <div>
                <strong>Categoria:</strong> {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
              </div>
              {product.team && (
                <div>
                  <strong>Squadra:</strong> {product.team}
                </div>
              )}
              <div>
                <strong>Taglie disponibili:</strong> {product.sizes.join(', ')}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Products */}
      <div className="text-center mt-4">
        <Link to="/products" className="btn btn-secondary">
          ← Torna ai Prodotti
        </Link>
      </div>
    </div>
  );
};

export default ProductDetail;
