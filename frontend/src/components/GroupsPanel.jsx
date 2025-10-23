import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';

const GroupsPanel = ({ groups, onCreateGroup, onDeleteGroup, onAddUserToGroup, onRemoveUserFromGroup, onAddGroupToWheel }) => {
  const [newGroupName, setNewGroupName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const userContext = useUser();

  const handleCreateGroup = () => {
    if (!userContext || !userContext.user) {
      alert('Vous devez être connecté pour créer un groupe');
      setShowAddForm(false);
      return;
    }

    if (newGroupName.trim()) {
      onCreateGroup(newGroupName.trim());
      setNewGroupName('');
      setShowAddForm(false);
    }
  };

  const handleToggleForm = () => {
    if (!userContext || !userContext.user) {
      alert('Vous devez être connecté pour créer un groupe');
      return;
    }
    setShowAddForm(!showAddForm);
  };

  if (!userContext || !userContext.user) {
    return (
      <div className="groups-panel">
        <div className="panel-header">
          <h3>📁 Groupes</h3>
        </div>
        <div className="login-required-message">
          <div className="login-required-icon">🔒</div>
          <h4>Connexion requise</h4>
          <p>Vous devez être connecté pour créer et gérer des groupes</p>
        </div>
      </div>
    );
  }

  return (
    <div className="groups-panel">
      <div className="panel-header">
        <h3>📁 Groupes</h3>
        <button
          onClick={handleToggleForm}
          className="btn-add-group"
        >
          {showAddForm ? '✕' : '+ Nouveau'}
        </button>
      </div>

      {showAddForm && (
        <div className="add-group-form">
          <input
            type="text"
            placeholder="Nom du groupe"
            value={newGroupName}
            onChange={(e) => setNewGroupName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleCreateGroup()}
            className="group-input"
          />
          <button onClick={handleCreateGroup} className="btn btn--success">
            ✅ Créer
          </button>
        </div>
      )}

      <div className="groups-list">
        {groups.length === 0 ? (
          <p className="empty-message">Aucun groupe créé</p>
        ) : (
          groups.map(group => (
            <div key={group.id} className="group-item">
              <div className="group-header">
                <h3>{group.name}</h3>
                <div className="group-actions">
                  <button
                    onClick={() => onAddGroupToWheel(group)}
                    className="btn btn--small btn--success"
                    title="Ajouter à la roue"
                  >
                    ➕ Roue
                  </button>
                  <button
                    onClick={() => onDeleteGroup(group.id)}
                    className="btn btn--small btn--danger"
                    title="Supprimer le groupe"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <div className="group-members">
                {group.members.length === 0 ? (
                  <p className="empty-members">Aucun membre</p>
                ) : (
                  <ul className="members-list">
                    {group.members.map(member => (
                      <li key={member.id} className="member-item">
                        <span>{member.username}</span>
                        <button
                          onClick={() => onRemoveUserFromGroup(group.id, member.id)}
                          className="btn-remove"
                          title="Retirer du groupe"
                        >
                          ❌
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div
                className="group-drop-zone"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const userData = e.dataTransfer.getData('user');
                  if (userData) {
                    const user = JSON.parse(userData);
                    onAddUserToGroup(group.id, user);
                  }
                }}
              >
                ⬇️ Glissez un utilisateur ici
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GroupsPanel;



