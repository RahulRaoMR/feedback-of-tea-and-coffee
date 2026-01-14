import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './FeedbackForm.css';

function FeedbackForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const machineId = location.state?.machineId || 'EX1N001';

  const [formData, setFormData] = useState({
    mood: '',
    beverageType: '',
    comments: '',
    name: '',
    employeeId: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save feedback to localStorage
    const feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    feedbacks.push({
      ...formData,
      machineId,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
    navigate('/ThankYouScreen');
  };

  return (
    <div className="feedback-container">
      <div className="machine-info">
        <div className="machine-id">{machineId}</div>
        <div className="company-name">RAMRAJ AGRO PVT LTD</div>
        <div className="floor">1st FLOOR</div>
        <img src="/emoticup-logo.png" alt="emoticup" className="logo" />
      </div>

      <div className="feedback-question">
        How was your <span className="brand-text">emoti</span>cup?
      </div>

      <form onSubmit={handleSubmit} className="feedback-form">
        <div className="mood-selection">
          <label className="mood-option">
            <input 
              type="radio" 
              name="mood" 
              value="happy"
              onChange={handleChange}
            />
            <span className="emoji">😊</span>
            <span>Happy</span>
          </label>

          <div className="beverage-options">
            <label>
              <input 
                type="radio" 
                name="beverageType" 
                value="coffee"
                onChange={handleChange}
              />
              <span>COFFEE</span>
            </label>
            <label>
              <input 
                type="radio" 
                name="beverageType" 
                value="tea"
                onChange={handleChange}
              />
              <span>TEA</span>
            </label>
          </div>

          <label className="mood-option">
            <input 
              type="radio" 
              name="mood" 
              value="unhappy"
              onChange={handleChange}
            />
            <span className="emoji">😞</span>
            <span>Unhappy</span>
          </label>
        </div>

        <div className="comments-section">
          <label>Comments, if any</label>
          <textarea
            name="comments"
            value={formData.comments}
            onChange={handleChange}
          />
        </div>

        <div className="user-info">
          <input
            type="text"
            name="name"
            placeholder="Name:"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="text"
            name="employeeId"
            placeholder="Employee ID:"
            value={formData.employeeId}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="submit-button">
          SUBMIT
        </button>
      </form>

      <button 
        className="back-button"
        onClick={() => navigate('/selection')}
      >
        BACK
      </button>

      <div className="website-link">www.emoticup.com</div>
    </div>
  );
}

export default FeedbackForm; 