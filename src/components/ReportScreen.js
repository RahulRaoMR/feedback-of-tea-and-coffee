import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ReportScreen.css';

function ReportScreen() {
  const navigate = useNavigate();
  
  const reportData = {
    happy: {
      tea: ,
      coffee: 9,
      votes: ,
      comments: 
    },
    unhappy: {
      tea: ,
      coffee: 
    }
  };

  return (
    <div className="phone-container">
      <div className="report-screen">
        <div className="logo">
          <h1> REPORTS</h1>
        </div>

        <div className="feedback-section">
          {/* Happy Section */}
          <div className="mood-section">
            <div className="mood-header">
              <span className="emoji">😊</span>
              <span className="mood-text">Happy</span>
            </div>
            
            <div className="beverage-stats">
              <div className="stat-row">
                <span className="beverage-icon">☕</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: `${reportData.happy.tea}%`, backgroundColor: '#fbc02d' }}></div>
                </div>
                <span className="percentage">{reportData.happy.tea}%</span>
              </div>
              
              <div className="stat-row">
                <span className="beverage-icon">🥤</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: `${reportData.happy.coffee}%`, backgroundColor: '#fbc02d' }}></div>
                </div>
                <span className="percentage">{reportData.happy.coffee}%</span>
              </div>
            </div>
          </div>

          {/* Unhappy Section */}
          <div className="mood-section">
            <div className="mood-header">
              <span className="emoji">😞</span>
              <span className="mood-text">Unhappy</span>
            </div>
            
            <div className="beverage-stats">
              <div className="stat-row">
                <span className="beverage-icon">☕</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: `${reportData.unhappy.tea}%`, backgroundColor: '#333' }}></div>
                </div>
                <span className="percentage">{reportData.unhappy.tea}%</span>
              </div>
              
              <div className="stat-row">
                <span className="beverage-icon">🥤</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: `${reportData.unhappy.coffee}%`, backgroundColor: '#333' }}></div>
                </div>
                <span className="percentage">{reportData.unhappy.coffee}%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="report-footer">
          <button className="footer-button votes">{reportData.happy.votes} Votes</button>
          <button className="footer-button comments">{reportData.happy.comments} comments</button>
          <button className="footer-button export">Export</button>
        </div>

        <button className="back-button" onClick={() => navigate('/home')}>
          BACK
        </button>
      </div>
    </div>
  );
}

export default ReportScreen; 