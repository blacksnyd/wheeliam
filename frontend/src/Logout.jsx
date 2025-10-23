import React from 'react';
import { useUser } from './contexts/UserContext';
import API_URL from './config';

const Logout = () => {
  const { user, logout } = useUser();

  const handleLogout = () => {
    fetch(`${API_URL}/api/logout`, {
      method: 'POST',
      credentials: 'include',
    })
      .then(res => {
        if (res.ok) {
          logout();
          // Recharger la page pour réinitialiser l'état
          window.location.reload();
        } else {
          console.error('Erreur logout serveur');
        }
      })
      .catch(console.error);
  };

  return(
    <>
    {user ? (
        <button className="logout-fixed-button" onClick={handleLogout}>
          🔓 Déconnexion
        </button>
      ) : (
        ""
      )}
    </>
  )
};
export default Logout;

