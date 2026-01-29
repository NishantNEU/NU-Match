import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>Dashboard</h2>
        <p>Welcome, {user?.email}! 🎉</p>
        <p className="subtitle">Your answers have been submitted successfully.</p>
        <p>Matching results will be revealed soon! Stay tuned! 💘</p>
        
        <button onClick={logout} className="btn-secondary">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;