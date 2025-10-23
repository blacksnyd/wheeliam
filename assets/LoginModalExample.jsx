import React, { useState } from 'react';
import Login from './Login';

/**
 * Exemple d'utilisation de la modal de connexion simplifiée
 * Ce composant montre comment intégrer la modal de connexion dans votre application
 */
const LoginModalExample = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const openLoginModal = () => {
    setIsLoginModalOpen(true);
  };

  const closeLoginModal = () => {
    setIsLoginModalOpen(false);
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Exemple d'utilisation de la Modal de Connexion</h2>
      
      <div style={{ marginBottom: '2rem' }}>
        <p>Cliquez sur le bouton ci-dessous pour ouvrir la modal de connexion :</p>
        
        <button 
          onClick={openLoginModal}
          style={{
            background: '#2563eb',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '4px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => {
            e.target.style.background = '#1d4ed8';
          }}
          onMouseOut={(e) => {
            e.target.style.background = '#2563eb';
          }}
        >
          🔐 Ouvrir la Modal de Connexion
        </button>
      </div>

      <div style={{ 
        background: '#f8f9fa', 
        padding: '1.5rem', 
        borderRadius: '8px',
        textAlign: 'left',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <h3>Fonctionnalités de la Modal :</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li>✨ <strong>Design simple et épuré</strong></li>
          <li>🎨 <strong>Interface claire</strong> et facile à utiliser</li>
          <li>📱 <strong>Responsive design</strong> pour mobile et desktop</li>
          <li>🚫 <strong>Gestion des erreurs</strong> avec messages clairs</li>
          <li>🔄 <strong>États de chargement</strong></li>
          <li>🎯 <strong>Fermeture automatique</strong> après connexion réussie</li>
          <li>⚡ <strong>Léger et rapide</strong></li>
        </ul>
      </div>

      {/* Modal de connexion */}
      {isLoginModalOpen && (
        <Login 
          isModal={true} 
          onClose={closeLoginModal}
        />
      )}
    </div>
  );
};

export default LoginModalExample;
