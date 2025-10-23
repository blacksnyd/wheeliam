import React from 'react';
import { useUser } from '../contexts/UserContext';

const UsersPanel = ({
  users,
  data,
  searchTerm,
  onSearchChange,
  onAddUserToWheel,
  onAddAllUsersToWheel,
}) => {
  const userContext = useUser();

  const filteredUsers = users.filter(user =>
    user.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!userContext || !userContext.user) {
    return (
      <div className="users-panel">
        <div className="panel-header">
          <h3>🎯 CDPI 2025</h3>
        </div>
        <div className="login-required-message">
          <div className="login-required-icon">🔒</div>
          <h4>Connexion requise</h4>
          <p>Connectez-vous pour voir les utilisateurs et créer une roue</p>
        </div>
      </div>
    );
  }

  return (
    <div className="users-panel">
      <div className="panel-header">
        <h3>🎯 CDPI 2025</h3>
        <div className="participant-count">
          {data.length} participant{data.length > 1 ? 's' : ''}
        </div>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Rechercher un participant"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="add-all-button-container">
        <button onClick={onAddAllUsersToWheel} className="add-all-button">
          ⚡️ Ajouter tout le monde à la roue
        </button>
      </div>

      <div className="users-list">
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <div
              key={user.id}
              className={`user-item ${data.some(item => item.option === user.username) ? 'selected' : ''}`}
              draggable
              onDragStart={(e) => e.dataTransfer.setData('user', JSON.stringify(user))}
              onClick={() => onAddUserToWheel(user)}
            >
              <span className="user-avatar">👤</span>
              <span className="user-name">{user.username}</span>
              <span className="user-status">
                {data.some(item => item.option === user.username) ? '✅' : '➕'}
              </span>
            </div>
          ))
        ) : (
          <div className="no-users">Aucun utilisateur trouvé</div>
        )}
      </div>

    </div>
  );
};

export default UsersPanel;



