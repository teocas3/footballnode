import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Checkout = ({ user, onOrderComplete }) => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState('');
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const [shippingData, setShippingData] = useState({
    firstName: '',
    lastName: '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Italia'
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });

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
      
      if (items.length === 0) {
        navigate('/cart');
        return;
      }

      setCartItems(items);

      // Fetch product details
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

  const handleShippingChange = (e) => {
    setShippingData({
      ...shippingData,
      [e.target.name]: e.target.value
    });
  };

  const handlePaymentChange = (e) => {
    setPaymentData({
      ...paymentData,
      [e.target.name]: e.target.value
    });
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const product = products[item.productId];
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const shipping = subtotal >= 50 ? 0 : 4.99;
    return subtotal + shipping;
  };

  const validateForm = () => {
    // Validate shipping data
    const requiredShippingFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'postalCode'];
    for (const field of requiredShippingFields) {
      if (!shippingData[field]) {
        setMessage(`❌ Il campo ${field} è obbligatorio`);
        return false;
      }
    }

    // Validate payment data
    const requiredPaymentFields = ['cardNumber', 'expiryDate', 'cvv', 'cardName'];
    for (const field of requiredPaymentFields) {
      if (!paymentData[field]) {
        setMessage(`❌ Il campo ${field} è obbligatorio`);
        return false;
      }
    }

    // Basic validation for card number (should be 16 digits)
    if (paymentData.cardNumber.replace(/\s/g, '').length !== 16) {
      setMessage('❌ Il numero della carta deve essere di 16 cifre');
      return false;
    }

    // Basic validation for CVV (should be 3 digits)
    if (paymentData.cvv.length !== 3) {
      setMessage('❌ Il CVV deve essere di 3 cifre');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setProcessing(true);
    setMessage('');

    try {
      // Prepare order data
      const orderData = {
        userId: user.id,
        items: cartItems.map(item => ({
          productId: item.productId,
          productName: products[item.productId]?.name,
          quantity: item.quantity,
          size: item.size,
          price: products[item.productId]?.price
        })),
        total: calculateTotal(),
        shippingAddress: shippingData,
        paymentMethod: 'card'
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        const result = await response.json();
        setOrderId(result.order.id);
        setOrderComplete(true);
        onOrderComplete();
      } else {
        const error = await response.json();
        setMessage(`❌ ${error.message}`);
      }
    } catch (error) {
      console.error('Error processing order:', error);
      setMessage('❌ Errore nell\'elaborazione dell\'ordine');
    } finally {
      setProcessing(false);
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

  if (orderComplete) {
    return (
      <div className="container p-4">
        <div className="text-center">
          <div className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
            <div style={{ fontSize: '64px', marginBottom: '24px' }}>✅</div>
            <h1 className="text-success mb-3">Ordine Confermato!</h1>
            <p className="mb-3">
              Il tuo ordine #{orderId} è stato elaborato con successo.
            </p>
            <p className="mb-4">
              Riceverai una email di conferma all'indirizzo {shippingData.email}
            </p>
            <div className="flex gap-2" style={{ justifyContent: 'center' }}>
              <Link to="/" className="btn btn-primary">
                Torna alla Home
              </Link>
              <Link to="/products" className="btn btn-secondary">
                Continua Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container p-4">
      <h1 className="mb-4">🚀 Checkout</h1>

      {message && (
        <div className="mb-3 p-3 rounded bg-danger text-white">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-2" style={{ gap: '32px', alignItems: 'start' }}>
          {/* Shipping & Payment Info */}
          <div>
            {/* Shipping Information */}
            <div className="card mb-4">
              <h2 className="mb-3">📦 Informazioni di Spedizione</h2>
              
              <div className="grid grid-2 gap-3 mb-3">
                <div>
                  <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                    Nome *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    className="input"
                    value={shippingData.firstName}
                    onChange={handleShippingChange}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                    Cognome *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    className="input"
                    value={shippingData.lastName}
                    onChange={handleShippingChange}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-2 gap-3 mb-3">
                <div>
                  <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="input"
                    value={shippingData.email}
                    onChange={handleShippingChange}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                    Telefono *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className="input"
                    value={shippingData.phone}
                    onChange={handleShippingChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                  Indirizzo *
                </label>
                <input
                  type="text"
                  name="address"
                  className="input"
                  value={shippingData.address}
                  onChange={handleShippingChange}
                  required
                />
              </div>

              <div className="grid grid-3 gap-3">
                <div>
                  <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                    Città *
                  </label>
                  <input
                    type="text"
                    name="city"
                    className="input"
                    value={shippingData.city}
                    onChange={handleShippingChange}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                    CAP *
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    className="input"
                    value={shippingData.postalCode}
                    onChange={handleShippingChange}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                    Paese *
                  </label>
                  <select
                    name="country"
                    className="input"
                    value={shippingData.country}
                    onChange={handleShippingChange}
                    required
                  >
                    <option value="Italia">Italia</option>
                    <option value="Francia">Francia</option>
                    <option value="Germania">Germania</option>
                    <option value="Spagna">Spagna</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="card">
              <h2 className="mb-3">💳 Informazioni di Pagamento</h2>
              
              <div className="mb-3">
                <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                  Numero Carta *
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  className="input"
                  placeholder="1234 5678 9012 3456"
                  value={paymentData.cardNumber}
                  onChange={handlePaymentChange}
                  maxLength="19"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                  Nome sulla Carta *
                </label>
                <input
                  type="text"
                  name="cardName"
                  className="input"
                  value={paymentData.cardName}
                  onChange={handlePaymentChange}
                  required
                />
              </div>

              <div className="grid grid-2 gap-3">
                <div>
                  <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                    Scadenza *
                  </label>
                  <input
                    type="text"
                    name="expiryDate"
                    className="input"
                    placeholder="MM/AA"
                    value={paymentData.expiryDate}
                    onChange={handlePaymentChange}
                    maxLength="5"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                    CVV *
                  </label>
                  <input
                    type="text"
                    name="cvv"
                    className="input"
                    placeholder="123"
                    value={paymentData.cvv}
                    onChange={handlePaymentChange}
                    maxLength="3"
                    required
                  />
                </div>
              </div>

              {/* Demo Payment Info */}
              <div className="mt-3 p-3" style={{ background: '#f8fafc', borderRadius: '8px' }}>
                <h4 className="mb-2">💡 Demo Payment:</h4>
                <p className="mb-1"><strong>Card:</strong> 1234 5678 9012 3456</p>
                <p className="mb-1"><strong>Expiry:</strong> 12/25</p>
                <p><strong>CVV:</strong> 123</p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="card" style={{ position: 'sticky', top: '100px' }}>
              <h2 className="mb-3">📋 Riepilogo Ordine</h2>
              
              {/* Cart Items */}
              <div className="mb-3">
                {cartItems.map(item => {
                  const product = products[item.productId];
                  if (!product) return null;

                  return (
                    <div key={item.id} className="flex-between mb-2 pb-2" style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-muted">
                          Taglia: {item.size} | Qty: {item.quantity}
                        </div>
                      </div>
                      <div className="font-medium">
                        €{(product.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="flex-between mb-2">
                <span>Subtotale:</span>
                <span>€{calculateSubtotal().toFixed(2)}</span>
              </div>
              
              <div className="flex-between mb-2">
                <span>Spedizione:</span>
                <span className="text-success">
                  {calculateSubtotal() >= 50 ? 'Gratuita' : '€4.99'}
                </span>
              </div>
              
              <hr style={{ margin: '16px 0', border: '1px solid #e2e8f0' }} />
              
              <div className="flex-between mb-4" style={{ fontSize: '20px', fontWeight: '700' }}>
                <span>Totale:</span>
                <span className="text-primary">€{calculateTotal().toFixed(2)}</span>
              </div>
              
              <button
                type="submit"
                disabled={processing}
                className="btn btn-success"
                style={{ width: '100%', marginBottom: '12px' }}
              >
                {processing ? 'Elaborazione...' : '🚀 Completa Ordine'}
              </button>
              
              <Link 
                to="/cart" 
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                ← Torna al Carrello
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
