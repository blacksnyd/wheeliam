import React from 'react';

const AuthButtons = ({ user, onOpenLogin, onOpenRegister }) => {
  if (user.user) return null;

  return (
    <>
      <button className="profile-fixed-button" onClick={onOpenLogin}>
        🔐 Connexion
      </button>
      <button className="register-fixed-button" onClick={onOpenRegister}>
        📝 Inscription
      </button>
    </>
  );
};

export default AuthButtons;



