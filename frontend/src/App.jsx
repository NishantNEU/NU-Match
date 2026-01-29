import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/Layout/ProtectedRoute';
import SignUp from './components/Auth/SignUp';
import Login from './components/Auth/Login';
import VerifyEmail from './components/Auth/VerifyEmail';
import ProfileForm from './components/Profile/ProfileForm';
import QuestionnaireForm from './components/Questions/QuestionnaireForm';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="app">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify-email" element={<VerifyEmail />} />

            {/* Protected Routes */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute requireVerified={true}>
                  <ProfileForm />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/questions"
              element={
                <ProtectedRoute requireVerified={true} requireProfile={true}>
                  <QuestionnaireForm />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute requireVerified={true} requireProfile={true}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;