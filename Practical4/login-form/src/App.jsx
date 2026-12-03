import { useState } from 'react';
import './App.css';

function App() {
  // Store username and password values using React useState
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Handle form submission
  const handleSubmit = (event) => {
    // Prevent the page from reloading when the form is submitted
    event.preventDefault();

    // Check if either username or password is empty
    if (username.trim() === '' || password.trim() === '') {
      alert('Please enter both username and password.');
      return;
    }

    // Show success message when both fields have values
    alert('Login Successful!');
  };

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-heading">
        <h1 id="login-heading" className="login-title">
          Welcome Back
        </h1>
        <p className="login-subtitle">Login to continue</p>

        {/* noValidate lets our handleSubmit function show the custom alert */}
        <form
          className="login-form"
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby="login-heading"
        >
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              className="form-input"
              placeholder="Enter your username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              enterKeyHint="done"
              required
            />
          </div>

          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </section>
    </main>
  );
}

export default App;
