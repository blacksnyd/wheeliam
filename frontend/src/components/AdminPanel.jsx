import React, { useState, useEffect } from 'react';
import API_URL from '../config';

const AdminPanel = ({ onClose, onUsersUpdated }) => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [newRole, setNewRole] = useState('');
  const [newProbability, setNewProbability] = useState(null);

  useEffect(() => {
    fetchUsers();
    fetchStats();
  }, []);

  const fetchUsers = () => {
    setLoading(true);
    fetch(`${API_URL}/api/admin/users`, {
      credentials: 'include',
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des utilisateurs');
        }
        return response.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur:', err);
        setError(err.message);
        setLoading(false);
      });
  };

  const fetchStats = () => {
    fetch(`${API_URL}/api/admin/stats`, {
      credentials: 'include',
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des statistiques');
        }
        return response.json();
      })
      .then(data => {
        setStats(data);
      })
      .catch(err => {
        console.error('Erreur stats:', err);
      });
  };

  const handleDeleteUser = (userId, username) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer l'utilisateur "${username}" ?`)) {
      return;
    }

    fetch(`${API_URL}/api/admin/users/${userId}`, {
      method: 'DELETE',
      credentials: 'include',
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Erreur lors de la suppression');
        }
        return response.json();
      })
      .then(() => {
        // Rafraîchir les stats et la liste
        fetchUsers();
        fetchStats();
        // Notifier le composant parent pour mettre à jour la roue
        if (onUsersUpdated) {
          onUsersUpdated();
        }
      })
      .catch(err => {
        alert('Erreur: ' + err.message);
      });
  };

  const startEditUser = (user) => {
    setEditingUser(user.id);
    setNewRole(user.roles.includes('ROLE_ADMIN') ? 'ROLE_ADMIN' : 'ROLE_USER');
    setNewProbability(user.probability === null ? 'null' : String(user.probability));
  };

  const handleUpdateUser = (userId) => {
    if (!newRole) {
      alert('Veuillez sélectionner un rôle');
      return;
    }

    const probValue = newProbability === 'null' ? null : parseInt(newProbability, 10);

    fetch(`${API_URL}/api/admin/users/${userId}`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        role: newRole,
        probability: probValue,
      }),
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Erreur lors de la mise à jour');
        }
        return response.json();
      })
      .then(() => {
        setEditingUser(null);
        setNewRole('');
        setNewProbability(null);
        fetchUsers();
        fetchStats();
        // Notifier le composant parent pour mettre à jour la roue
        if (onUsersUpdated) {
          onUsersUpdated();
        }
      })
      .catch(err => {
        alert('Erreur: ' + err.message);
      });
  };

  if (loading) {
    return (
      <div className="simple-login-form">
        <h2>⚙️ Administration</h2>
        <p style={{ textAlign: 'center', color: '#6b7280' }}>Chargement...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="simple-login-form">
        <h2>⚙️ Administration</h2>
        <div className="simple-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="simple-login-form">
      <h2>⚙️ Administration</h2>

      <div className="admin-stats-simple">
        <div className="stat-item-simple">
          <span className="stat-label-simple">👥 Total utilisateurs</span>
          <span className="stat-value-simple">{stats?.totalUsers || 0}</span>
        </div>
        <div className="stat-item-simple">
          <span className="stat-label-simple">🎯 Total tirages</span>
          <span className="stat-value-simple">{stats?.totalSpins || 0}</span>
        </div>
      </div>

      {stats?.topWinners && stats.topWinners.length > 0 && (
        <div className="admin-top-winners">
          <h4>🏆 Top 5 gagnants</h4>
          <div className="top-winners-list">
            {stats.topWinners.slice(0, 5).map((winner, index) => (
              <div key={index} className="top-winner-item">
                <span className="winner-rank">#{index + 1}</span>
                <span className="winner-name">{winner.username}</span>
                <span className="winner-wins">{winner.wins} victoire{winner.wins > 1 ? 's' : ''}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="admin-users-simple">
        {users.map(user => (
          <div key={user.id} className="admin-user-simple">
            {editingUser === user.id ? (
              <div className="admin-edit-mode">
                <div className="admin-user-header-simple">
                  <strong>{user.username}</strong>
                  <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>ID: {user.id}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 600, minWidth: '60px' }}>Rôle:</label>
                    <select
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      style={{
                        padding: '0.5rem',
                        borderRadius: '8px',
                        border: '2px solid #e5e7eb',
                        fontSize: '0.875rem',
                        flex: 1
                      }}
                    >
                      <option value="ROLE_USER">👤 Utilisateur</option>
                      <option value="ROLE_ADMIN">👑 Administrateur</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 600, minWidth: '60px' }}>Proba:</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={newProbability === 'null' ? '' : newProbability}
                      onChange={(e) => setNewProbability(e.target.value === '' ? 'null' : e.target.value)}
                      placeholder="0-100"
                      style={{
                        padding: '0.5rem',
                        borderRadius: '8px',
                        border: '2px solid #e5e7eb',
                        fontSize: '0.875rem',
                        flex: 1
                      }}
                    />
                  </div>
                </div>
                <div className="admin-role-select-group">
                  <button
                    onClick={() => handleUpdateUser(user.id)}
                    className="admin-btn-simple admin-btn-simple--success"
                  >
                    ✓ Valider
                  </button>
                  <button
                    onClick={() => {
                      setEditingUser(null);
                      setNewRole('');
                      setNewProbability(null);
                    }}
                    className="admin-btn-simple admin-btn-simple--cancel"
                  >
                    ✕ Annuler
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="admin-user-header-simple">
                  <div>
                    <strong>{user.username}</strong>
                    <span className={`admin-badge-simple ${user.roles.includes('ROLE_ADMIN') ? 'admin-badge-simple--admin' : ''}`}>
                      {user.roles.includes('ROLE_ADMIN') ? '👑 Admin' : '👤 User'}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    Prob: {user.probability}%
                  </span>
                </div>
                <div className="admin-actions-simple">
                  <button
                    onClick={() => startEditUser(user)}
                    className="admin-btn-simple admin-btn-simple--edit"
                  >
                    ✏️ Modifier
                  </button>
                  <button
                    onClick={() => handleDeleteUser(user.id, user.username)}
                    className="admin-btn-simple admin-btn-simple--danger"
                  >
                    🗑️ Supprimer
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPanel;

