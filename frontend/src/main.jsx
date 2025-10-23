import React from 'react';
import './styles/app.css';
import { createRoot } from 'react-dom/client';
import { UserProvider } from './contexts/UserContext';
import Home from './Home';

const App = () => {
  return (
    <UserProvider>
      <Home />
    </UserProvider>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);



