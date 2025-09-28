import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = ({ user, onCartUpdate }) => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [user, navigate]);

  const fetchCart = async () => {
    if (!user) return;

    try {
      const response = await fetch(`/api/cart/${user.id}`);
      const items = await response.json();
      setCartItems(items);

      // Fetch product details for each cart item
      const productPromises = items.map(item => 
        fetch(`/api/products/${item.productId}`).then(res => res.json())
      );
      
      const productDetails = await Promise.all(productPromises);
      const productsMap = {};
      productDetails.forEach(product => {
        productsMap[product.id] = product;
      });
      setProducts(productsMap);
    } catch (error) {
      console.error('Error fetching cart:', error);
      setMessage('❌ Errore nel caricamento del carrello');
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const response = await fetch(`/api/cart/${itemId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setCartItems(cartItems.filter(item => item.id !== itemId));
        onCartUpdate();
        setMessage('✅ Prodotto rimosso dal carrello');
        setTimeout(() => setMessage(''), 3000);
      } else {
        const error = await response.json();
        setMessage(`❌ ${error.message}`);
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
      setMessage('❌ Errore nella rimozione del prodotto');
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const product = products[item.productId];
      return total + (product ? product.price * item.quantity : 0);
    }, 0).toFixed(2);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'maglie': return '👕';
      case 'scarpe': return '👟';
      case 'accessori': return '⚽';
      default: return '🏪';
    }
  };

  if (!user) {
    return null; // Will redirect to login
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container p-4">
      <h1 className="mb-4">🛒 Il Tuo Carrello</h1>

      {message && (
        <div className={`mb-3 p-3 rounded ${message.includes('✅') ? 'bg-success text-white' : 'bg-danger text-white'}`}>
          {message}
        </div>
      )}

      {cartItems.length === 0 ? (
        <div className="text-center p-4">
          <div className="card">
            <div style={{ fontSize: '64px', marginBottom: '24px' }}>🛒</div>
            <h2>Il tuo carrello è vuoto</h2>
            <p className="mb-4">Aggiungi alcuni prodotti per iniziare!</p>
            <Link to="/products" className="btn btn-primary">
              Esplora Prodotti
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-2" style={{ gap: '32px', alignItems: 'start' }}>
          {/* Cart Items */}
          <div>
            <h2 className="mb-3">Prodotti nel Carrello ({cartItems.length})</h2>
            <div className="flex-column gap-3">
              {cartItems.map(item => {
                const product = products[item.productId];
                if (!product) return null;

                return (
                  <div key={item.id} className="card">
                    <div className="flex gap-3">
                      <div 
                        className="product-image" 
                        style={{ 
                          width: '100px', 
                          height: '100px', 
                          fontSize: '32px',
                          flexShrink: 0
                        }}
                      >
                        {getCategoryIcon(product.category)}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="mb-1">
                          <Link 
                            to={`/products/${product.id}`} 
                            className="text-primary"
                            style={{ textDecoration: 'none' }}
                          >
                            {product.name}
                          </Link>
                        </h3>
                        
                        {product.team && (
                          <div className="mb-1">
                            <span className="product-team">{product.team}</span>
                          </div>
                        )}
                        
                        <div className="flex-between mb-2">
                          <div>
                            <span className="text-muted">Taglia: </span>
                            <strong>{item.size}</strong>
                          </div>
                          <div>
                            <span className="text-muted">Quantità: </span>
                            <strong>{item.quantity}</strong>
                          </div>
                        </div>
                        
                        <div className="flex-between">
                          <div className="product-price">
                            €{(product.price * item.quantity).toFixed(2)}
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="btn btn-danger btn-sm"
                          >
                            🗑️ Rimuovi
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="card" style={{ position: 'sticky', top: '100px' }}>
              <h2 className="mb-3">Riepilogo Ordine</h2>
              
              <div className="flex-between mb-2">
                <span>Subtotale:</span>
                <span>€{calculateTotal()}</span>
              </div>
              
              <div className="flex-between mb-2">
                <span>Spedizione:</span>
                <span className="text-success">
                  {parseFloat(calculateTotal()) >= 50 ? 'Gratuita' : '€4.99'}
                </span>
              </div>
              
              <hr style={{ margin: '16px 0', border: '1px solid #e2e8f0' }} />
              
              <div className="flex-between mb-4" style={{ fontSize: '20px', fontWeight: '700' }}>
                <span>Totale:</span>
                <span className="text-primary">
                  €{(parseFloat(calculateTotal()) + (parseFloat(calculateTotal()) >= 50 ? 0 : 4.99)).toFixed(2)}
                </span>
              </div>
              
              {parseFloat(calculateTotal()) < 50 && (
                <div className="mb-3 p-3" style={{ background: '#fff3cd', borderRadius: '8px', border: '1px solid #ffeaa7' }}>
                  <small>
                    💡 Aggiungi €{(50 - parseFloat(calculateTotal())).toFixed(2)} per la spedizione gratuita!
                  </small>
                </div>
              )}
              
              <Link 
                to="/checkout" 
                className="btn btn-success"
                style={{ width: '100%', marginBottom: '12px' }}
              >
                🚀 Procedi al Checkout
              </Link>
              
              <Link 
                to="/products" 
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                ← Continua Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
