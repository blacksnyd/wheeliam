import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import API_URL from '../config';

const UserProfile = ({ onClose }) => {
  const userContext = useUser();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userContext || !userContext.user) {
      setLoading(false);
      return;
    }

    fetch(`${API_URL}/api/user/stats`, {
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
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur:', err);
        setError(err.message);
        setLoading(false);
      });
  }, [userContext]);

  if (!userContext || !userContext.user) {
    return (
      <div className="simple-login-form">
        <h2>👤 Mon Profil</h2>
        <div className="simple-error">
          Vous devez être connecté pour voir vos statistiques.
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="simple-login-form">
        <h2>👤 Mon Profil</h2>
        <p style={{ textAlign: 'center', color: '#6b7280' }}>Chargement des statistiques...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="simple-login-form">
        <h2>👤 Mon Profil</h2>
        <div className="simple-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="simple-login-form">
      <h2>👤 {userContext.user.username}</h2>

      <div className="profile-stats-simple">
        <div className="stat-item-simple">
          <span className="stat-label-simple">🏆 Victoires</span>
          <span className="stat-value-simple">{stats.totalWins || 0}</span>
        </div>

        <div className="stat-item-simple">
          <span className="stat-label-simple">🎯 Participations</span>
          <span className="stat-value-simple">{stats.totalParticipations || 0}</span>
        </div>

        <div className="stat-item-simple">
          <span className="stat-label-simple">📊 Taux de réussite</span>
          <span className="stat-value-simple">{stats.winRate || 0}%</span>
        </div>
      </div>

      {stats?.recentWins && stats.recentWins.length > 0 && (
        <div className="recent-wins-simple">
          <h4>🌟 Dernières victoires</h4>
          <div className="recent-wins-list-simple">
            {stats.recentWins.map((win, index) => (
              <div key={index} className="recent-win-simple">
                <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                  {new Date(win.date).toLocaleDateString('fr-FR', {
                    day: '2-digit',
                    month: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
                {win.groupName && (
                  <div style={{ fontSize: '0.875rem', color: '#6366f1', fontWeight: 600 }}>
                    Groupe: {win.groupName}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;



