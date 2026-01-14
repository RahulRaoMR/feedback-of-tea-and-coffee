import React, { useEffect, useState } from 'react';
import './FeedbackStats.css';

function FeedbackStats() {
  const [stats, setStats] = useState({
    happy: { tea: 0, coffee: 0 },
    unhappy: { tea: 0, coffee: 0 },
    totalVotes: 0,
    totalComments: 0
  });

  // Add this to force updates when component mounts and when localStorage changes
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
      console.log('Current feedback data:', feedbackData); // Debug log
      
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

      // Debug logs
      console.log('Counts:', {
        happyCoffee,
        happyTea,
        unhappyCoffee,
        unhappyTea,
        totalVotes
      });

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
        <div className="mood-section">
          <div className="mood-header">
            <span className="emoji">😊</span>
            <span className="mood-label">Happy</span>
          </div>
          
          <div className="stat-bar">
            <span className="beverage-icon">☕</span>
            <div className="progress-container">
              <div 
                className="progress-bar happy"
                style={{ width: `${stats.happy.coffee}%` }}
              ></div>
            </div>
            <span className="percentage">{stats.happy.coffee}%</span>
          </div>

          <div className="stat-bar">
            <span className="beverage-icon">🥤</span>
            <div className="progress-container">
              <div 
                className="progress-bar happy"
                style={{ width: `${stats.happy.tea}%` }}
              ></div>
            </div>
            <span className="percentage">{stats.happy.tea}%</span>
          </div>
        </div>

        <div className="mood-section">
          <div className="mood-header">
            <span className="emoji">😞</span>
            <span className="mood-label">Unhappy</span>
          </div>

          <div className="stat-bar">
            <span className="beverage-icon">☕</span>
            <div className="progress-container">
              <div 
                className="progress-bar unhappy"
                style={{ width: `${stats.unhappy.coffee}%` }}
              ></div>
            </div>
            <span className="percentage">{stats.unhappy.coffee}%</span>
          </div>

          <div className="stat-bar">
            <span className="beverage-icon">🥤</span>
            <div className="progress-container">
              <div 
                className="progress-bar unhappy"
                style={{ width: `${stats.unhappy.tea}%` }}
              ></div>
            </div>
            <span className="percentage">{stats.unhappy.tea}%</span>
          </div>
        </div>
      </div>

      <div className="footer">
        <div className="stats-pills">
          <div className="stat-pill">{stats.totalVotes} Votes</div>
          <div className="stat-pill">{stats.totalComments} comments</div>
          <button className="export-btn">Export</button>
        </div>
      </div>
    </div>
  );
}

export default FeedbackStats; 