import React from 'react';
import { useNavigate } from 'react-router-dom';
import { handleExportFeedback } from './utils/exportUtils';
import './HomeScreen.css';

// Use the correct path to your image in the public folder
function HomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <header className="header">
        <img 
          src="/wolf-facs-2015.png"  // Access directly from public folder
          alt="Wolf Facs Logo" 
          className="logo" 
          onError={(e) => {
            console.error('Error loading image:', e);
            console.log('Attempted image path:', '/wolf-facs-2015.png');
          }}
        />
      </header>
      <div className="grid">
        <button className="grid-item" onClick={() => navigate('/selection')}>START DEMO</button>
        <button className="grid-item" onClick={() => navigate('/CreateAccountForm')}>CREATE ACCOUNT</button>
        <button className="grid-item" onClick={() => navigate('/feedback-stats')}>REPORTS</button>
        <button className="grid-item" onClick={() => navigate('/create-machine')}>ADD<br /><span>(FLOOR/MACHINE/ADDRESS)</span></button>
        <button className="grid-item" onClick={handleExportFeedback}>EXPORT</button>
        <button className="grid-item" onClick={() => navigate('/')}>LOG OUT</button>
      </div>
    </div>
  );
}

export default HomeScreen;
