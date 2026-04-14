import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ReportLost from './pages/ReportLost';
import ReportFound from './pages/ReportFound';
import BrowseItems from './pages/BrowseItems';
import MyReports from './pages/MyReports';
import Claims from './pages/Claims';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Landing from './pages/Landing';
import './style.css';

// Redirect logged-in users away from auth pages
function PublicRoute({ children }) {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
}

// Redirect guests to login
function PrivateRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

// Admin-only route
function AdminRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/admin/login" replace />;
  if (user.role !== 'ADMIN') return <Navigate to="/dashboard" replace />;
  return children;
}

function AppContent() {
  const { user, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':    return user?.role === 'ADMIN'
                            ? <AdminDashboard setCurrentPage={setCurrentPage} />
                            : <Dashboard setCurrentPage={setCurrentPage} />;
      case 'report-lost':  return <ReportLost />;
      case 'report-found': return <ReportFound />;
      case 'browse':       return <BrowseItems />;
      case 'my-reports':   return <MyReports />;
      case 'claims':       return <Claims />;
      default:             return user?.role === 'ADMIN'
                            ? <AdminDashboard setCurrentPage={setCurrentPage} />
                            : <Dashboard setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <Routes>
      {/* Public landing */}
      <Route path="/" element={<Landing onGetStarted={() => navigate('/login')} />} />

      {/* Auth routes — redirect to dashboard if already logged in */}
      <Route path="/login" element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      } />
      <Route path="/register" element={
        <PublicRoute>
          <Register />
        </PublicRoute>
      } />
      <Route path="/admin/login" element={
        <PublicRoute>
          <AdminLogin />
        </PublicRoute>
      } />

      {/* Protected dashboard */}
      <Route path="/dashboard" element={
        <PrivateRoute>
          <Layout
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            user={user}
            onLogout={handleLogout}
          >
            {renderPage()}
          </Layout>
        </PrivateRoute>
      } />

      {/* Admin-only dashboard shortcut */}
      <Route path="/admin" element={
        <AdminRoute>
          <Layout
            currentPage="dashboard"
            setCurrentPage={setCurrentPage}
            user={user}
            onLogout={handleLogout}
          >
            <AdminDashboard setCurrentPage={setCurrentPage} />
          </Layout>
        </AdminRoute>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

