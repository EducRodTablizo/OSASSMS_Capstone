import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const user = {
      name: username || 'Office Staff',
      role: 'Office Staff',
    };
    localStorage.setItem('osasms_user', JSON.stringify(user));
    navigate('/dashboard');
  };

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-header">
          <h1>OSASMS Login</h1>
          <p>Enter any credentials to continue to the dashboard prototype.</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <label>
            Username
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" required />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
          </label>
          <button type="submit" className="primary-button">
            Login
          </button>
          <p className="login-hint">This is a frontend-only prototype. No backend login is required.</p>
        </form>
      </div>
    </div>
  );
}
