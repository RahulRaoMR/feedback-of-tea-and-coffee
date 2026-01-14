import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './MachineConfirmation.css';

function MachineConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const machineId = location.state?.machineId || 'EX1N001';

  const handleStartDemo = () => {
    navigate('/selection');
  };

  return (
    <div className="confirmation-container">
      <h1 className="confirmation-title">Congragulations!</h1>
      
      <div className="machine-id">
        {machineId}
      </div>
      
      <div className="machine-image-container">
        <img 
          src="/machine-image.png" 
          alt="Q TEA PIE Machine" 
          className="machine-image"
        />
      </div>
      
      <button 
        className="start-demo-button"
        onClick={handleStartDemo}
      >
        START DEMO
      </button>
    </div>
  );
}

export default MachineConfirmation; 