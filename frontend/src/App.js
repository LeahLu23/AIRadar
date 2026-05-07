import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import AuthModal from './components/AuthModal';
import FeedbackButton from './components/FeedbackButton';
import HomePage from './pages/HomePage';
import ProductDetail from './pages/ProductDetail';
import ReportPage from './pages/ReportPage';
import ComparePage from './pages/ComparePage';
import InsightPage from './pages/InsightPage';
import AboutPage from './pages/AboutPage';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('airadar_token');
    const email = localStorage.getItem('airadar_email');
    const id = localStorage.getItem('airadar_user_id');
    if (token && email && id) {
      setUser({ id, email, token });
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    localStorage.setItem('airadar_token', userData.token);
    localStorage.setItem('airadar_email', userData.email);
    localStorage.setItem('airadar_user_id', userData.id);
    setUser({ id: userData.id, email: userData.email, token: userData.token });
    setAuthModalOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('airadar_token');
    localStorage.removeItem('airadar_email');
    localStorage.removeItem('airadar_user_id');
    setUser(null);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen card-bg">
        <Header
          onSearch={setSearchTerm}
          user={user}
          onLoginClick={() => setAuthModalOpen(true)}
          onLogout={handleLogout}
        />
        <Routes>
          <Route path="/" element={<HomePage searchTerm={searchTerm} />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/insights" element={<InsightPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
        <AuthModal
          open={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
        <FeedbackButton />
      </div>
    </BrowserRouter>
  );
}

export default App;