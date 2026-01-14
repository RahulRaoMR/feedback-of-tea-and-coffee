import React, { useState } from 'react';
import './CreateAccountForm.css'; // Make sure to create and style this CSS file
import { useNavigate } from 'react-router-dom';
import { authService } from './services/auth';

function CreateAccountForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    customerName: '',
    address: '',
    floor: '',
    contactNumber: '',
    email: '',
    machine: '',
    machineId: '',
    demoIncharge: '',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.username || !formData.password) {
      setError('Username and password are required');
      return;
    }

    if (authService.register(formData)) {
      // Auto-login after registration
      authService.login(formData.username, formData.password);
      navigate('/home');
    } else {
      setError('Username already exists');
    }
  };

  return (
    <div className="create-account-form">
      <h2>Create Account</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Customer Name</label>
          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Floor / Building</label>
          <input
            type="text"
            name="floor"
            value={formData.floor}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Contact Number</label>
          <input
            type="text"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Email ID</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Machine</label>
          <input
            type="text"
            name="machine"
            value={formData.machine}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Machine ID</label>
          <input
            type="text"
            name="machineId"
            value={formData.machineId}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Demo Incharge</label>
          <input
            type="text"
            name="demoIncharge"
            value={formData.demoIncharge}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="submit-button">Submit</button>
      </form>
    </div>
  );
}

export default CreateAccountForm;
