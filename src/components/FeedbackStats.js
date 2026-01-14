import React, { useState, useEffect } from 'react';
import { handleExportFeedback } from '../utils/exportUtils';
import './FeedbackStats.css';

const FeedbackStats = () => {
  const [stats, setStats] = useState({
    happy: { tea: 0, coffee: 0 },
    unhappy: { tea: 0, coffee: 0 },
    totalVotes: 0,
    totalComments: 0
  });

  useEffect(() => {
    calculateStats();
    
    // Add event listener for localStorage changes
    window.addEventListener('storage', calculateStats);
    
    return () => {
      window.removeEventListener('storage', calculateStats);
    };
  }, []);

  const calculateStats = () => {
    try {
      // Get fresh data from localStorage
      const feedbackData = JSON.parse(localStorage.getItem('feedbackData') || '[]');
      
      // Calculate totals
      const totalVotes = feedbackData.length;
      const totalComments = feedbackData.filter(item => item.comment && item.comment.trim()).length;

      // Initialize counters
      let happyCoffee = 0;
      let happyTea = 0;
      let unhappyCoffee = 0;
      let unhappyTea = 0;

      // Count each feedback type
      feedbackData.forEach(item => {
        if (item.rating === 'happy') {
          if (item.beverageType === 'coffee') happyCoffee++;
          if (item.beverageType === 'tea') happyTea++;
        } else if (item.rating === 'unhappy') {
          if (item.beverageType === 'coffee') unhappyCoffee++;
          if (item.beverageType === 'tea') unhappyTea++;
        }
      });

      // Calculate percentages
      const calculatePercentage = (value) => {
        return totalVotes > 0 ? Math.round((value / totalVotes) * 100) : 0;
      };

      // Update state with new calculations
      setStats({
        happy: {
          coffee: calculatePercentage(happyCoffee),
          tea: calculatePercentage(happyTea)
        },
        unhappy: {
          coffee: calculatePercentage(unhappyCoffee),
          tea: calculatePercentage(unhappyTea)
        },
        totalVotes,
        totalComments
      });

    } catch (error) {
      console.error('Error calculating stats:', error);
    }
  };

  return (
    <div className="stats-container">
      <div className="stats-section">
        {/* Happy Section */}
        <div className="stat-row">
          <div className="stat-header">
            <span role="img" aria-label="happy" className="emoji">😊</span>
            <span className="label">Happy</span>
          </div>
          <div className="stat-bars">
            <div className="stat-item">
              <span role="img" aria-label="coffee" className="icon">☕</span>
              <div className="progress-bar">
                <div 
                  className="progress" 
                  style={{ 
                    width: `${stats.happy.coffee}%`, 
                    backgroundColor: '#FFB800' 
                  }}
                ></div>
              </div>
              <span className="percentage">{stats.happy.coffee}%</span>
            </div>
            <div className="stat-item">
              <span role="img" aria-label="tea" className="icon">🥤</span>
              <div className="progress-bar">
                <div 
                  className="progress" 
                  style={{ 
                    width: `${stats.happy.tea}%`, 
                    backgroundColor: '#FFB800' 
                  }}
                ></div>
              </div>
              <span className="percentage">{stats.happy.tea}%</span>
            </div>
          </div>
        </div>

        {/* Unhappy Section */}
        <div className="stat-row">
          <div className="stat-header">
            <span role="img" aria-label="unhappy" className="emoji">😞</span>
            <span className="label">Unhappy</span>
          </div>
          <div className="stat-bars">
            <div className="stat-item">
              <span role="img" aria-label="coffee" className="icon">☕</span>
              <div className="progress-bar">
                <div 
                  className="progress" 
                  style={{ 
                    width: `${stats.unhappy.coffee}%`, 
                    backgroundColor: '#000' 
                  }}
                ></div>
              </div>
              <span className="percentage">{stats.unhappy.coffee}%</span>
            </div>
            <div className="stat-item">
              <span role="img" aria-label="tea" className="icon">🥤</span>
              <div className="progress-bar">
                <div 
                  className="progress" 
                  style={{ 
                    width: `${stats.unhappy.tea}%`, 
                    backgroundColor: '#000' 
                  }}
                ></div>
              </div>
              <span className="percentage">{stats.unhappy.tea}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-footer">
        <button className="stats-button votes">{stats.totalVotes} Votes</button>
        <button className="stats-button comments">{stats.totalComments} comments</button>
        <button className="stats-button export" onClick={handleExportFeedback}>Export</button>
      </div>
    </div>
  );
};

export default FeedbackStats; 