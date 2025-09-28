import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        onLogin(data.user);
        navigate('/');
      } else {
        setMessage(`❌ ${data.message}`);
      }
    } catch (error) {
      console.error('Login error:', error);
      setMessage('❌ Errore durante il login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="flex-center" style={{ minHeight: '60vh' }}>
        <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
          <div className="text-center mb-4">
            <h1>🔐 Accedi</h1>
            <p>Accedi al tuo account Football Portal</p>
          </div>

          <form onSubmit={handleSubmit}>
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
                placeholder="La tua password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {message && (
              <div className="mb-3 p-3 rounded bg-danger text-white">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              {loading ? 'Accesso in corso...' : 'Accedi'}
            </button>
          </form>

          <div className="text-center mt-4">
            <p>
              Non hai un account?{' '}
              <Link to="/register" className="text-primary">
                Registrati qui
              </Link>
            </p>
          </div>

          {/* Demo Credentials */}
          <div className="mt-4 p-3" style={{ background: '#f8fafc', borderRadius: '8px' }}>
            <h4 className="mb-2">Demo Account:</h4>
            <p className="mb-1"><strong>Email:</strong> demo@footballportal.com</p>
            <p><strong>Password:</strong> demo123</p>
            <button
              onClick={() => setFormData({ email: 'demo@footballportal.com', password: 'demo123' })}
              className="btn btn-secondary btn-sm mt-2"
            >
              Usa Credenziali Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
