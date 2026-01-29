import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const ProfileForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    preferredGenders: [],
    year: '',
    major: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { checkAuth } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenderPreferenceChange = (gender) => {
    const updated = formData.preferredGenders.includes(gender)
      ? formData.preferredGenders.filter(g => g !== gender)
      : [...formData.preferredGenders, gender];
    setFormData({ ...formData, preferredGenders: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.preferredGenders.length === 0) {
      setError('Please select at least one gender preference');
      return;
    }

    setLoading(true);

    try {
      await api.post('/profile', formData);
      await checkAuth(); // Refresh user state
      navigate('/questions');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card profile-card">
        <h2>Create Your Profile</h2>
        <p className="subtitle">Tell us about yourself</p>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </div>

          <div className="form-group">
            <label>I am *</label>
            <select name="gender" value={formData.gender} onChange={handleChange} required>
              <option value="">Select...</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="non-binary">Non-binary</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
          </div>

          <div className="form-group">
            <label>Interested in * (select all that apply)</label>
            <div className="checkbox-group">
              {['male', 'female', 'non-binary'].map(gender => (
                <label key={gender} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.preferredGenders.includes(gender)}
                    onChange={() => handleGenderPreferenceChange(gender)}
                  />
                  {gender.charAt(0).toUpperCase() + gender.slice(1)}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Year</label>
            <select name="year" value={formData.year} onChange={handleChange}>
              <option value="">Select...</option>
              <option value="freshman">Freshman</option>
              <option value="sophomore">Sophomore</option>
              <option value="junior">Junior</option>
              <option value="senior">Senior</option>
              <option value="grad">Graduate Student</option>
            </select>
          </div>

          <div className="form-group">
            <label>Major</label>
            <input
              type="text"
              name="major"
              value={formData.major}
              onChange={handleChange}
              placeholder="Computer Science"
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Saving...' : 'Continue to Questions'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileForm;