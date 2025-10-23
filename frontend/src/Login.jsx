import React, { useState } from 'react';
import { useUser } from './contexts/UserContext';
import API_URL from './config';

const Login = ({ onClose }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { refreshUser } = useUser();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    fetch(`${API_URL}/api/login`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    })
      .then((response) => {
        if (!response.ok) {
          return response.json().then(data => {
            setError(data.error || 'Pseudo ou mot de passe incorrect.');
            setLoading(false);
            return Promise.reject('Login failed');
          });
        }
        return response.json();
      })
      .then(() => {
        return refreshUser();
      })
      .then(() => {
        if (onClose) {
          onClose();
        }
      })
      .catch((err) => {
        if (err !== 'Login failed') {
          console.error('Erreur de connexion :', err);
          setError(err.message || "Erreur lors de la connexion.");
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="simple-login-form">
      <h2>Connexion</h2>

      <form onSubmit={handleLogin}>
        <div>
          <label>Nom d'utilisateur :</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Votre nom d'utilisateur"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label>Mot de passe :</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Votre mot de passe"
            required
            disabled={loading}
          />
        </div>

        {error && <div className="simple-error">{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
    </div>
  );
};

export default Login;

