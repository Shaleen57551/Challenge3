import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Calculator from './pages/Calculator';
import Tracker from './pages/Tracker';
import Advisor from './pages/Advisor';
import Challenges from './pages/Challenges';
import Analytics from './pages/Analytics';
import Education from './pages/Education';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import { useState } from 'react';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-900">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        
        <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
          <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
          
          <main className="w-full grow p-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/calculator" element={<Calculator />} />
              <Route path="/tracker" element={<Tracker />} />
              <Route path="/advisor" element={<Advisor />} />
              <Route path="/challenges" element={<Challenges />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/education" element={<Education />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
