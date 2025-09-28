import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setMessage('❌ Le password non corrispondono');
      setLoading(false);
      return;
    }

    // Validate password length
    if (formData.password.length < 6) {
      setMessage('❌ La password deve essere di almeno 6 caratteri');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Auto-login after successful registration
        const loginResponse = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          }),
        });

        if (loginResponse.ok) {
          const loginData = await loginResponse.json();
          onLogin(loginData.user);
          navigate('/');
        } else {
          setMessage('✅ Registrazione completata! Ora puoi accedere.');
          setTimeout(() => navigate('/login'), 2000);
        }
      } else {
        setMessage(`❌ ${data.message}`);
      }
    } catch (error) {
      console.error('Registration error:', error);
      setMessage('❌ Errore durante la registrazione');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="flex-center" style={{ minHeight: '60vh' }}>
        <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
          <div className="text-center mb-4">
            <h1>📝 Registrati</h1>
            <p>Crea il tuo account Football Portal</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                Nome Completo
              </label>
              <input
                type="text"
                name="name"
                className="input"
                placeholder="Il tuo nome completo"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                Email
              </label>
              <input
                type="email"
                name="email"
                className="input"
                placeholder="La tua email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                Password
              </label>
              <input
                type="password"
                name="password"
                className="input"
                placeholder="Scegli una password (min. 6 caratteri)"
                value={formData.password}
                onChange={handleChange}
                required
                minLength="6"
              />
            </div>

            <div className="mb-3">
              <label className="mb-1" style={{ display: 'block', fontWeight: '500' }}>
                Conferma Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                className="input"
                placeholder="Ripeti la password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            {message && (
              <div className={`mb-3 p-3 rounded ${message.includes('✅') ? 'bg-success text-white' : 'bg-danger text-white'}`}>
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              {loading ? 'Registrazione in corso...' : 'Registrati'}
            </button>
          </form>

          <div className="text-center mt-4">
            <p>
              Hai già un account?{' '}
              <Link to="/login" className="text-primary">
                Accedi qui
              </Link>
            </p>
          </div>

          {/* Registration Benefits */}
          <div className="mt-4 p-3" style={{ background: '#f8fafc', borderRadius: '8px' }}>
            <h4 className="mb-2">Vantaggi della registrazione:</h4>
            <ul style={{ paddingLeft: '20px', margin: 0 }}>
              <li>Carrello salvato</li>
              <li>Storico ordini</li>
              <li>Checkout veloce</li>
              <li>Offerte esclusive</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
