import { useState } from 'react';

function CoachPage({ token, user, onLogout }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    const response = await fetch('http://localhost:4000/api/coach/prompt', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ question }),
    });
    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error || 'Request failed');
      return;
    }

    setAnswer(data.answer);
  };

  return (
    <div className="coach-shell">
      <header>
        <div>
          <h1>AI Coding Interview Coach</h1>
          <p>Welcome, {user?.name ?? 'candidate'}.</p>
        </div>
        <button onClick={onLogout}>Logout</button>
      </header>

      <main>
        <section className="question-form">
          <h2>Ask a technical question</h2>
          <form onSubmit={handleSubmit}>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows="6"
              placeholder="E.g. Explain quicksort and show JS code."
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Thinking…' : 'Get answer'}
            </button>
          </form>
          {error && <p className="error">{error}</p>}
        </section>

        {answer && (
          <section className="answer-card">
            <h2>Coach answer</h2>
            <pre>{answer}</pre>
          </section>
        )}
      </main>
    </div>
  );
}

export default CoachPage;
