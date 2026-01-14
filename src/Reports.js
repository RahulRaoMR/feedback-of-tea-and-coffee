import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Reports.css';

function Reports() {
  const [stats, setStats] = useState({
    happy: { tea: 0, coffee: 0 },
    unhappy: { tea: 0, coffee: 0 },
    totalVotes: 0,
    totalComments: 0
  });

  const navigate = useNavigate();

  useEffect(() => {
    // Get feedback data from localStorage
    const feedbackData = JSON.parse(localStorage.getItem('feedbackData') || '[]');
    
    // Calculate totals
    const totalVotes = feedbackData.length;
    const totalComments = feedbackData.filter(item => item.comment && item.comment.trim()).length;

    // Count each category
    const counts = feedbackData.reduce((acc, item) => {
      const mood = item.rating;
      const beverage = item.beverageType;
      
      if (!acc[mood]) acc[mood] = { tea: 0, coffee: 0 };
      acc[mood][beverage]++;
      
      return acc;
    }, { happy: { tea: 0, coffee: 0 }, unhappy: { tea: 0, coffee: 0 } });

    // Calculate percentages
    const calculatePercentage = (value) => {
      return totalVotes > 0 ? Math.round((value / totalVotes) * 100) : 0;
    };

    setStats({
      happy: {
        tea: calculatePercentage(counts.happy.tea),
        coffee: calculatePercentage(counts.happy.coffee)
      },
      unhappy: {
        tea: calculatePercentage(counts.unhappy.tea),
        coffee: calculatePercentage(counts.unhappy.coffee)
      },
      totalVotes,
      totalComments
    });
  }, []);

  const handleExport = () => {
    const feedbackData = JSON.parse(localStorage.getItem('feedbackData') || '[]');
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Machine ID,Rating,Beverage Type,Comment,Name,Employee ID,Date,Time\n"
      + feedbackData.map(row => 
          `${row.machineId},${row.rating},${row.beverageType},${row.comment},${row.name},${row.employeeId},${row.date},${row.time}`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `feedback_report_${new Date().toISOString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBack = () => {
    navigate('/selection');
  };

  return (
    <div className="reports-container">
      <div className="stats-section">
        {/* Happy Section */}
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

        {/* Unhappy Section */}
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
          <button className="export-btn" onClick={handleExport}>Export</button>
        </div>
        <button className="back-btn" onClick={handleBack}>BACK</button>
      </div>
    </div>
  );
}

export default Reports; 