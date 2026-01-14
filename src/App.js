import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import LoginPage from './LoginPage';
import HomeScreen from './HomeScreen';
import SelectionScreen from './SelectionScreen';
import FeedbackForm from './FeedbackForm';
import ThankYouScreen from './ThankYouScreen';
import CreateAccountForm from './CreateAccountForm';
import ProtectedRoute from './components/ProtectedRoute';
import CreateMachine from './CreateMachine';
import ReportScreen from './ReportScreen';
import MachineConfirmation from './components/MachineConfirmation';

import FeedbackStats from './components/FeedbackStats';

function App() {
  return (
    <Router>
      <div className="App">
      
        <Routes>
          {/* Dfine routes for each page */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/selection" element={<SelectionScreen />} />
          <Route path="/feedbackform" element={<FeedbackForm />} />
          <Route path="/ThankYouScreen" element={<ThankYouScreen />} />
          <Route path="/CreateAccountForm" element={<CreateAccountForm />} />
          <Route path="/feedback-stats" element={<FeedbackStats />} />
          <Route 
            path="/create-machine" 
            element={
              <ProtectedRoute>
                <CreateMachine />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/machine-confirmation" 
            element={
              <ProtectedRoute>
                <MachineConfirmation />
              </ProtectedRoute>
            } 
          />
          <Route path="/ReportScreen" element={<ReportScreen />} />
          <Route path="/thankyouscreen" element={<ThankYouScreen />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;