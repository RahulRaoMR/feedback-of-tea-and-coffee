import React from 'react';
import { useLocation } from 'react-router-dom';

function ReportScreen() {
  const location = useLocation();
  const feedback = location.state?.feedback;

  return (
    <div className="report-container">
      <h1>Feedback Report</h1>
      {feedback ? (
        <div>
          <p><strong>Mood:</strong> {feedback.mood}</p>
          <p><strong>Beverage Type:</strong> {feedback.beverageType}</p>
          <p><strong>Comments:</strong> {feedback.comments}</p>
          <p><strong>Name:</strong> {feedback.name}</p>
          <p><strong>Employee ID:</strong> {feedback.employeeId}</p>
        </div>
      ) : (
        <p>No feedback data available.</p>
      )}
    </div>
  );
}

export default ReportScreen;
