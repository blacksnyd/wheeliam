import React from 'react';

const WinnerAnnouncement = ({ winner }) => {
  if (!winner) return null;

  return (
    <div className="winner-announcement">
      <div className="winner-badge">🏆</div>
      <p className="winner-text">Le gagnant est : <strong>{winner}</strong></p>
    </div>
  );
};

export default WinnerAnnouncement;



