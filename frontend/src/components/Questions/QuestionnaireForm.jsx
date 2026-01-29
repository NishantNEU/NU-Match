import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';

const QuestionnaireForm = () => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await api.get('/questions');
      setQuestions(response.data.questions);
    } catch (err) {
      setError('Failed to load questions');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate all questions answered
    const unanswered = questions.filter(q => !answers[q.id]);
    if (unanswered.length > 0) {
      setError('Please answer all questions before submitting');
      return;
    }

    setSubmitting(true);

    try {
      const answersArray = Object.entries(answers).map(([questionId, answer]) => ({
        questionId,
        answer
      }));

      await api.post('/questions/submit', { answers: answersArray });
      alert('Answers submitted successfully! 🎉');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit answers');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading">Loading questions...</div>;

  return (
    <div className="questionnaire-container">
      <div className="questionnaire-card">
        <h2>Personality Questions</h2>
        <p className="subtitle">Answer honestly to find your best match! 💘</p>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          {questions.map((question, index) => (
            <div key={question.id} className="question-block">
              <label className="question-label">
                {index + 1}. {question.text}
              </label>

              {question.type === 'multiple-choice' && (
                <div className="radio-group">
                  {question.options.map((option) => (
                    <label key={option} className="radio-label">
                      <input
                        type="radio"
                        name={question.id}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              )}

              {question.type === 'scale' && (
                <div className="scale-group">
                  {question.options.map((option) => (
                    <label key={option} className="scale-label">
                      <input
                        type="radio"
                        name={question.id}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              )}

              {question.type === 'text' && (
                <textarea
                  value={answers[question.id] || ''}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  placeholder="Type your answer here..."
                  rows="3"
                />
              )}
            </div>
          ))}

          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? 'Submitting...' : 'Submit Answers'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default QuestionnaireForm;