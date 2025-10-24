import React, { useState, useEffect, useCallback } from 'react';
import { useUser } from './contexts/UserContext';
import Login from './Login';
import Register from './Register';
import Modal from './Modal';
import Logout from './Logout';
import UsersPanel from './components/UsersPanel';
import GroupsPanel from './components/GroupsPanel';
import WheelPanel from './components/WheelPanel';
import WinnerAnnouncement from './components/WinnerAnnouncement';
import AuthButtons from './components/AuthButtons';
import UserProfile from './components/UserProfile';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';
import API_URL from './config';


const Home = () => {
  const [data, setData] = useState([]);
  const [users, setUsers] = useState([]);
  const [groups, setGroups] = useState([]);
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(null);
  const [winner, setWinner] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const user = useUser();

  const fetchUsers = useCallback(() => {
    fetch(`${API_URL}/api/users`)
      .then(res => res.json())
      .then(jsonData => {
        setUsers(jsonData);
        // Mettre à jour les probabilités dans la roue si des utilisateurs sont déjà présents
        setData(prevData =>
          prevData.map(wheelItem => {
            if (wheelItem.isGroup) {
              return wheelItem;
            }
            const updatedUser = jsonData.find(u => u.username === wheelItem.option);
            if (updatedUser) {
              return { ...wheelItem, probability: updatedUser.probability ?? 50 };
            }
            return wheelItem;
          })
        );
      })
      .catch(err => {
        console.error('Erreur fetch:', err);
        setUsers([]);
      });
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const choosePrizeIndex = useCallback((data) => {
    // Système de PRIORITÉ : celui avec la proba la plus haute gagne
    // Trouver la probabilité maximale
    const maxProbability = Math.max(...data.map(u => u.probability ?? 50));

    // Filtrer tous les utilisateurs qui ont cette probabilité maximale
    const topCandidates = data
      .map((u, i) => ({ ...u, index: i, effectiveProbability: u.probability ?? 50 }))
      .filter(u => u.effectiveProbability === maxProbability);

    // Si plusieurs personnes ont la même proba max, tirer au sort entre elles
    const rand = Math.floor(Math.random() * topCandidates.length);
    const winner = topCandidates[rand];

    return winner.index;
  }, []);

  const handleSpinClick = useCallback(() => {
    if (data.length > 1) {
      const newPrizeNumber = choosePrizeIndex(data);
      setPrizeNumber(newPrizeNumber);
      setMustSpin(true);
      setWinner(null);
    } else {
      alert('2 participants minimum');
    }
  }, [data, choosePrizeIndex]);


  const handleStopSpinning = useCallback(() => {
    setMustSpin(false);
    if (prizeNumber !== null && data[prizeNumber]) {
      const selectedItem = data[prizeNumber];
      let winnerName = null;
      let groupName = null;

      // Si c'est un groupe, tirer un membre aléatoire
      if (selectedItem.isGroup && selectedItem.members && selectedItem.members.length > 0) {
        const randomMember = selectedItem.members[Math.floor(Math.random() * selectedItem.members.length)];
        winnerName = randomMember.username;
        groupName = selectedItem.option;
        setWinner(`${selectedItem.option}`);
      } else {
        winnerName = selectedItem.option;
        setWinner(selectedItem.option);
      }

      // Sauvegarder le tirage dans la base de données
      const participants = data.map(item => {
        if (item.isGroup && item.members) {
          return item.members.map(m => m.username);
        }
        return item.option;
      }).flat();

      fetch(`${API_URL}/api/spin/save`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          winner: winnerName,
          participants: participants,
          groupName: groupName
        })
      })
      .then(response => response.json())
      .catch(err => {
        console.error('Erreur lors de la sauvegarde du tirage:', err);
      });
    } else {
      setWinner(null);
    }
  }, [prizeNumber, data]);
  console.log('VITE_API_URL:', import.meta.env.VITE_API_URL);
  console.log('Toutes les env vars:', import.meta.env);

  const handleAddUserToWheel = (user) => {
    const alreadyExists = data.some(item => item.option === user.username);
    if (!alreadyExists) {
      setData(prev => [...prev, { option: user.username, probability: user.probability ?? 50 }]);
      setSearchTerm('');
    } else {
      setData(prev => prev.filter(item => item.option !== user.username));
    }
  };

  const handleAddAllUsersToWheel = () => {
    setData(users.map(user => ({ option: user.username, probability: user.probability ?? 50 })));
  };


  const openLoginModal = () => {
    setIsRegisterModalOpen(false);
    setIsLoginModalOpen(true);
  };

  const closeLoginModal = () => {
    setIsLoginModalOpen(false);
    // Rafraîchir les users après connexion
    fetchUsers();
  };

  const openRegisterModal = () => {
    setIsLoginModalOpen(false);
    setIsRegisterModalOpen(true);
  };

  const closeRegisterModal = () => {
    setIsRegisterModalOpen(false);
    // Rafraîchir les users après inscription
    fetchUsers();
  };

  const handleCreateGroup = (groupName) => {
    const newGroup = {
      id: Date.now(),
      name: groupName,
      members: []
    };
    setGroups([...groups, newGroup]);
  };

  const handleDeleteGroup = (groupId) => {
    setGroups(groups.filter(g => g.id !== groupId));
  };

  const handleAddUserToGroup = (groupId, user) => {
    setGroups(groups.map(group => {
      if (group.id === groupId) {
        if (!group.members.find(m => m.id === user.id)) {
          return {
            ...group,
            members: [...group.members, user]
          };
        }
      }
      return group;
    }));
  };

  const handleRemoveUserFromGroup = (groupId, userId) => {
    setGroups(groups.map(group => {
      if (group.id === groupId) {
        return {
          ...group,
          members: group.members.filter(m => m.id !== userId)
        };
      }
      return group;
    }));
  };

  const handleAddGroupToWheel = (group) => {
    if (group.members.length === 0) {
      alert('Le groupe est vide !');
      return;
    }

    // Vérifier si le groupe n'est pas déjà dans la roue
    if (data.some(item => item.groupId === group.id && item.isGroup)) {
      alert('Ce groupe est déjà dans la roue !');
      return;
    }

    const groupEntry = {
      option: group.name,
      probability: 50,
      groupId: group.id,
      isGroup: true,
      members: group.members
    };

    setData([...data, groupEntry]);
  };

  return (
    <>

      <Modal isOpen={isLoginModalOpen} onClose={closeLoginModal}>
        <Login onClose={closeLoginModal} />
      </Modal>

      <Modal isOpen={isRegisterModalOpen} onClose={closeRegisterModal}>
        <Register onClose={closeRegisterModal} onSuccess={fetchUsers} />
      </Modal>

      <Modal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)}>
        <UserProfile onClose={() => setIsProfileOpen(false)} />
      </Modal>

      <Modal isOpen={isAdminPanelOpen} onClose={() => setIsAdminPanelOpen(false)}>
        <AdminPanel onClose={() => setIsAdminPanelOpen(false)} onUsersUpdated={fetchUsers} />
      </Modal>

      <AuthButtons user={user} onOpenLogin={openLoginModal} onOpenRegister={openRegisterModal} />

      {user && user.user && (
        <button
          onClick={() => setIsProfileOpen(true)}
          className="profile-fixed-button"
          title="Mon profil"
        >
          👤 Profil
        </button>
      )}

      {user && user.user && user.user.roles && user.user.roles.includes('ROLE_ADMIN') && (
        <button
          onClick={() => setIsAdminPanelOpen(true)}
          className="admin-fixed-button"
          title="Administration"
        >
          ⚙️ Administration
        </button>
      )}

      <Logout />

      <div className="wheel-page">
        <div className="wheel-page-header">
          <h1 className="wheel-title">🎯 Wheeliam</h1>
          <WinnerAnnouncement winner={winner} />
        </div>

        <div className="wheel-page-content">
          <div className="left-column">
            <GroupsPanel
              groups={groups}
              onCreateGroup={handleCreateGroup}
              onDeleteGroup={handleDeleteGroup}
              onAddUserToGroup={handleAddUserToGroup}
              onRemoveUserFromGroup={handleRemoveUserFromGroup}
              onAddGroupToWheel={handleAddGroupToWheel}
            />

            <UsersPanel
              users={users}
              data={data}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onAddUserToWheel={handleAddUserToWheel}
              onAddAllUsersToWheel={handleAddAllUsersToWheel}
            />
          </div>

          <WheelPanel
            data={data}
            mustSpin={mustSpin}
            prizeNumber={prizeNumber}
            onSpinClick={handleSpinClick}
            onStopSpinning={handleStopSpinning}
          />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;
