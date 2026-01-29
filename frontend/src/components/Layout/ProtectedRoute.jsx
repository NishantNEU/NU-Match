import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, requireVerified = false, requireProfile = false }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (requireVerified && !user.isVerified) {
    return <Navigate to="/verify-email" />;
  }

  if (requireProfile && !user.profileComplete) {
    return <Navigate to="/profile" />;
  }

  return children;
};

export default ProtectedRoute;