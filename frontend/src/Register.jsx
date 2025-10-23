import React, { useState } from 'react';
import API_URL from './config';

const Register = ({ onClose, onSuccess }) => {
  const [username, setUsername] = useState('');
  const [plainPassword, setPlainPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (plainPassword !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);

    fetch(`${API_URL}/api/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username,
        plainPassword,
      }),
    })
      .then((response) => {
        const contentType = response.headers.get('content-type');

        if (contentType && contentType.includes('application/json')) {
          return response.json().then((data) => {
            if (response.ok) {
              setSuccess('Inscription réussie ! Vous pouvez vous connecter.');
              setUsername('');
              setPlainPassword('');
              setConfirmPassword('');
              // Rafraîchir la liste des users
              if (onSuccess) {
                onSuccess();
              }
              if (onClose) {
                setTimeout(() => {
                  onClose();
                }, 2000);
              }
            } else {
              const message =
                (data.errors && data.errors.join(' ')) ||
                data.message ||
                `Erreur ${response.status}`;
                setError(message);
            }
          });
        }
      })
      .catch((err) => {
        console.error('Erreur réseau ou JS:', err);
        setError("Impossible de s'inscrire. Vérifiez votre connexion ou réessayez plus tard.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="simple-login-form">
      <h2>Inscription</h2>
      <form onSubmit={handleRegister}>
        <div className="form-group">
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

        <div className="form-group">
          <label>Mot de passe :</label>
          <input
            type="password"
            value={plainPassword}
            onChange={(e) => setPlainPassword(e.target.value)}
            placeholder="Votre mot de passe"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Confirmer le mot de passe :</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirmez votre mot de passe"
            required
            disabled={loading}
          />
        </div>

        {error && <div className="simple-error">{error}</div>}
        {success && <div className="simple-success">{success}</div>}

        <button type="submit" className="simple-login-button" disabled={loading}>
          {loading ? 'Création du compte...' : "S'inscrire"}
        </button>
      </form>
    </div>
  );
};

export default Register;

