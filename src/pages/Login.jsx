
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    await login(email);
    navigate('/profile');
  };

  return (
    <section className="login-box">
      <h1>Login</h1>

      <p>Enter any valid email to test the login.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={event => {
            setEmail(event.target.value);
            setError('');
          }}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" className="primary-btn">
          Login
        </button>
      </form>
    </section>
  );
}
