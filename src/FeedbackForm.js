import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './FeedbackForm.css';

function FeedbackForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const machineName = location.state?.machineName || 'Machine';
  
  const [formData, setFormData] = useState({
    rating: '',
    beverageType: '',
    comment: '',
    name: '',
    employeeId: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    try {
      const feedback = {
        machineId: machineName,
        ...formData,
        timestamp: new Date().toISOString(),
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
      };

      // Get existing feedback from localStorage
      const existingFeedback = JSON.parse(localStorage.getItem('feedbackData') || '[]');
      existingFeedback.push(feedback);
      localStorage.setItem('feedbackData', JSON.stringify(existingFeedback));

      // Trigger storage event for other components
      window.dispatchEvent(new Event('storage'));

      navigate('/thankyouscreen');
    } catch (error) {
      console.error('Error submitting feedback:', error);
    }
  };

  const handleBack = () => {
    navigate('/selection');
  };

  return (
    <div className="feedback-form">
      <h2>How was your <span className="highlight">emoti</span>cup ?</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="rating-section">
          <div className="rating-options">
            <label className="option">
              <input
                type="radio"
                name="rating"
                value="happy"
                checked={formData.rating === 'happy'}
                onChange={handleChange}
                required
              />
              <span className="emoji">😊</span>
              <span>Happy</span>
            </label>

            <div className="beverage-options">
              <label className="option">
                <input
                  type="radio"
                  name="beverageType"
                  value="coffee"
                  checked={formData.beverageType === 'coffee'}
                  onChange={handleChange}
                  required
                />
                <span className="beverage-icon">☕</span>
                <span>COFFEE</span>
              </label>

              <label className="option">
                <input
                  type="radio"
                  name="beverageType"
                  value="tea"
                  checked={formData.beverageType === 'tea'}
                  onChange={handleChange}
                />
                <span className="beverage-icon">🥤</span>
                <span>TEA</span>
              </label>
            </div>

            <label className="option">
              <input
                type="radio"
                name="rating"
                value="unhappy"
                checked={formData.rating === 'unhappy'}
                onChange={handleChange}
              />
              <span className="emoji">😞</span>
              <span>Unhappy</span>
            </label>
          </div>
        </div>

        <div className="comment-section">
          <label>Comments, if any</label>
          <textarea
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            className="comment-box"
          />
        </div>

        <div className="user-info">
          <div className="input-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Employee ID:</label>
            <input
              type="text"
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="button-group">
          <button type="button" onClick={handleBack} className="back-btn">
            BACK
          </button>
          <button type="submit" className="submit-btn">
            SUBMIT
          </button>
        </div>
      </form>

      
    </div>
  );
}

export default FeedbackForm;
