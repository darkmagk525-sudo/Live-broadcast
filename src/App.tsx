import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './hooks/useAuth';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import HomePage from './pages/Home/HomePage';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import StreamsPage from './pages/Streams/StreamsPage';
import PricingPage from './pages/Pricing/PricingPage';
import AdminDashboard from './pages/Admin/AdminDashboard';
import PaymentPage from './pages/Payment/PaymentPage';
import ManualPaymentPage from './pages/Payment/ManualPaymentPage';
import PaymentSuccessPage from './pages/Payment/PaymentSuccessPage';
import FawryInstructionsPage from './pages/Payment/FawryInstructionsPage';
import AboutPage from './pages/About/AboutPage';
import ContactPage from './pages/Contact/ContactPage';
import SettingsPage from './pages/Settings/SettingsPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={
              <Layout>
                <HomePage />
              </Layout>
            } />
            
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route path="/pricing" element={
              <Layout>
                <PricingPage />
              </Layout>
            } />

            <Route path="/about" element={
              <Layout>
                <AboutPage />
              </Layout>
            } />

            <Route path="/contact" element={
              <Layout>
                <ContactPage />
              </Layout>
            } />

            {/* Payment Routes */}
            <Route path="/payment/:planId" element={
              <ProtectedRoute requireAuth>
                <PaymentPage />
              </ProtectedRoute>
            } />
            
            <Route path="/payment/manual" element={
              <ProtectedRoute requireAuth>
                <ManualPaymentPage />
              </ProtectedRoute>
            } />

            <Route path="/payment/fawry" element={
              <ProtectedRoute requireAuth>
                <Layout>
                  <FawryInstructionsPage />
                </Layout>
              </ProtectedRoute>
            } />

            <Route path="/payment/success" element={
              <ProtectedRoute requireAuth>
                <Layout>
                  <PaymentSuccessPage />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Protected Routes */}
            <Route path="/streams" element={
              <ProtectedRoute requireAuth requireSubscription>
                <Layout>
                  <StreamsPage />
                </Layout>
              </ProtectedRoute>
            } />

            <Route path="/settings" element={
              <ProtectedRoute requireAuth>
                <Layout>
                  <SettingsPage />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute requireAuth requireAdmin>
                <Layout>
                  <AdminDashboard />
                </Layout>
              </ProtectedRoute>
            } />

            {/* 404 Route */}
            <Route path="*" element={
              <Layout>
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                      404
                    </h1>
                    <p className="text-gray-600 mb-8">
                      الصفحة المطلوبة غير موجودة
                    </p>
                    <a
                      href="/"
                      className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                    >
                      العودة للصفحة الرئيسية
                    </a>
                  </div>
                </div>
              </Layout>
            } />
          </Routes>
          
          {/* Toast Notifications */}
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
                fontFamily: 'Cairo, Tajawal, sans-serif',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#10B981',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
