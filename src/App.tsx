import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from './lib/store';
import { DashboardLayout } from './components/DashboardLayout';

import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { FarmerDashboard } from './pages/farmer/Dashboard';
import { FarmerParcels } from './pages/farmer/Parcels';
import { FarmerProduction } from './pages/farmer/Production';
import { FarmerInsights } from './pages/farmer/Insights';

import { BuyerDashboard } from './pages/buyer/Dashboard';
import { BuyerBrowse } from './pages/buyer/Browse';
import { BuyerRequests } from './pages/buyer/Requests';

import { AdminDashboard } from './pages/admin/Dashboard';

import { PageWrapper } from './components/PageWrapper';
import { AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';

// Placeholder standard component for missing pages to avoid errors while we build
function Placeholder({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center h-full min-h-[400px]">
      <div className="text-center">
        <h2 className="text-2xl font-serif font-bold text-forest mb-2">{title}</h2>
        <p className="text-charcoal/60">This page is under construction.</p>
      </div>
    </div>
  );
}

// Protected Route Wrapper
function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode, allowedRoles: ('farmer'|'buyer'|'admin')[] }) {
  const { userRole } = useAppStore();
  
  if (!userRole) {
    return <Navigate to="/login" replace />;
  }
  
  if (!allowedRoles.includes(userRole as any)) {
    return <Navigate to={`/${userRole}/dashboard`} replace />;
  }
  
  return <DashboardLayout>{children}</DashboardLayout>;
}

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Landing /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Auth type="login" /></PageWrapper>} />
        <Route path="/register" element={<PageWrapper><Auth type="register" /></PageWrapper>} />
        
        {/* Farmer Routes */}
        <Route path="/farmer/dashboard" element={<PageWrapper><ProtectedRoute allowedRoles={['farmer']}><FarmerDashboard /></ProtectedRoute></PageWrapper>} />
        <Route path="/farmer/parcels" element={<PageWrapper><ProtectedRoute allowedRoles={['farmer']}><FarmerParcels /></ProtectedRoute></PageWrapper>} />
        <Route path="/farmer/production" element={<PageWrapper><ProtectedRoute allowedRoles={['farmer']}><FarmerProduction /></ProtectedRoute></PageWrapper>} />
        <Route path="/farmer/insights" element={<PageWrapper><ProtectedRoute allowedRoles={['farmer']}><FarmerInsights /></ProtectedRoute></PageWrapper>} />
        
        {/* Buyer Routes */}
        <Route path="/buyer/dashboard" element={<PageWrapper><ProtectedRoute allowedRoles={['buyer']}><BuyerDashboard /></ProtectedRoute></PageWrapper>} />
        <Route path="/buyer/browse" element={<PageWrapper><ProtectedRoute allowedRoles={['buyer']}><BuyerBrowse /></ProtectedRoute></PageWrapper>} />
        <Route path="/buyer/requests" element={<PageWrapper><ProtectedRoute allowedRoles={['buyer']}><BuyerRequests /></ProtectedRoute></PageWrapper>} />
        
        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<PageWrapper><ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute></PageWrapper>} />
        <Route path="/admin/analytics" element={<PageWrapper><ProtectedRoute allowedRoles={['admin']}><Placeholder title="Analytics" /></ProtectedRoute></PageWrapper>} />
        <Route path="/admin/map" element={<PageWrapper><ProtectedRoute allowedRoles={['admin']}><Placeholder title="GIS Map" /></ProtectedRoute></PageWrapper>} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

