import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ThankYouScreen.css';

function ThankYouScreen() {
  const navigate = useNavigate();

  return (
    <div className="thank-you-screen">
      <div className="thank-you-container">
        <img 
          src="/smiley.png"  // Access directly from public folder
          alt="Smiley Face" 
          className="smiley-logo"
          onError={(e) => {
            console.error('Error loading image:', e);
            console.log('Attempted image path:', '/smiley.png');
          }}
        />
        <h1>Thank You!</h1>
        <p>Your feedback has been submitted successfully.</p>
        <button 
          className="home-button"
          onClick={() => navigate('/selection')}
        >
          BACK TO SELECTION
        </button>
      </div>
    </div>
  );
}

export default ThankYouScreen;
