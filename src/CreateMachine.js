import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreateMachine.css';

function CreateMachine() {
  const navigate = useNavigate();
  const [machineData, setMachineData] = useState({
    name: '',
    model: '',
    serialNumber: '',
    location: '',
    installationDate: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMachineData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Get existing machines or initialize empty array
    const existingMachines = JSON.parse(localStorage.getItem('machines') || '[]');
    
    // Add new machine with unique ID
    const newMachine = {
      id: Date.now().toString(),
      ...machineData
    };
    
    // Save to localStorage
    localStorage.setItem('machines', JSON.stringify([...existingMachines, newMachine]));
    
    // Navigate back to selection screen
    navigate('/selection');
  };

  return (
    <div className="create-machine-form">
      <h2>Add New Machine</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Machine Name</label>
          <input
            type="text"
            name="name"
            value={machineData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Model</label>
          <input
            type="text"
            name="model"
            value={machineData.model}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Serial Number</label>
          <input
            type="text"
            name="serialNumber"
            value={machineData.serialNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            name="location"
            value={machineData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Installation Date</label>
          <input
            type="date"
            name="installationDate"
            value={machineData.installationDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit">Save Machine</button>
          <button type="button" onClick={() => navigate('/selection')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default CreateMachine; 