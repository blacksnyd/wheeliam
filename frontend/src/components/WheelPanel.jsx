import React, { memo } from 'react';
import { Wheel } from 'react-custom-roulette';
import { useUser } from '../contexts/UserContext';

const WheelPanel = memo(({
  data,
  mustSpin,
  prizeNumber,
  onSpinClick,
  onStopSpinning,
}) => {
  const groupsInWheel = data.filter(item => item.isGroup);
  const userContext = useUser();

  // Transformer les données pour la roue (ne garder que les propriétés nécessaires)
  const wheelData = data.map(item => ({
    option: item.option,
    style: { textColor: '#ffffff' }
  }));

  const handleSpinClick = () => {
    if (!userContext || !userContext.user) {
      alert('Vous devez être connecté pour faire tourner la roue');
      return;
    }
    onSpinClick();
  };

  return (
    <div className="wheel-panel">
      {data.length > 0 ? (
        <>
          <div className="wheel-container">
            <div className="wheel-wrapper">
              <Wheel
                mustStartSpinning={mustSpin}
                prizeNumber={prizeNumber ?? 0}
                data={wheelData}
                backgroundColors={['#3e3e3e', '#df3428', '#16a34a', '#2563eb', '#9333ea', '#ea580c']}
                textColors={['#ffffff']}
                onStopSpinning={onStopSpinning}
              />
              <button
                className="spin-button-center"
                onClick={handleSpinClick}
                disabled={mustSpin || data.length < 2}
              >
                {mustSpin ? '⏳' : '🎯'}
              </button>
            </div>
          </div>

          {groupsInWheel.length > 0 && (
            <div className="groups-members-display">
              {groupsInWheel.map((group) => (
                <div key={group.groupId} className="group-members-item">
                  <span className="group-name-label">{group.option} :</span>{' '}
                  <span className="group-members-list">
                    {group.members.map((member, idx) => (
                      <span key={member.id}>
                        {member.username}{idx < group.members.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="empty-wheel">
          <div className="empty-wheel-icon">🎡</div>
          <h3>Roue vide</h3>
          <p>Ajoutez des participants en cliquant sur leurs noms dans la liste</p>
        </div>
      )}
    </div>
  );
});

export default WheelPanel;



