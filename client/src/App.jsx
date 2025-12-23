
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import UploadPage from './pages/Upload';
import ChatPage from './pages/Chat';

import { Web3Provider } from './components/Web3Provider';

import DoctorDashboard from './pages/DoctorDashboard';
import EmergencyView from './pages/EmergencyView';

function App() {
  return (
    <Web3Provider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/emergency" element={<EmergencyView />} />

          {/* Protected Routes Wrapper */}
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/chat" element={<ChatPage />} />
          </Route>
        </Routes>
      </Router>
    </Web3Provider>
  );
}

export default App;
