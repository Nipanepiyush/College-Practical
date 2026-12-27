import { useEffect, useRef, useState } from 'react';

export default function AuthModal({
  isOpen,
  initialMode = 'login',
  registeredUsers,
  onLoginSuccess,
  onRegisterSuccess,
  onClose,
}) {
  const dialogRef = useRef(null);
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const isSignUp = mode === 'signup';

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (!cleanEmail || !password) {
      setError('Please enter your email and password.');
      return;
    }

    if (isSignUp) {
      if (!cleanName) {
        setError('Please enter your full name.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      const exists = registeredUsers.some(
        (u) => u.email.toLowerCase() === cleanEmail
      );
      if (exists) {
        setError('An account with this email already exists. Please sign in.');
        return;
      }

      onRegisterSuccess({
        id: `u-${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        password,
      });
      return;
    }

    // Sign in check
    const matched = registeredUsers.find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === password
    );
    if (!matched) {
      setError('Invalid email or password. Try the Demo Account button below.');
      return;
    }

    onLoginSuccess(matched);
  }

  function handleDemoLogin() {
    setError('');
    const demoUser = registeredUsers[0];
    onLoginSuccess(demoUser);
  }

  return (
    <dialog
      ref={dialogRef}
      className="shop-dialog auth-dialog"
      aria-labelledby="auth-modal-title"
      closedby="any"
      onClose={onClose}
    >
      <div className="modal-pad">
        <div className="modal-top">
          <div className="modal-brand-row">
            <img
              src="/shopnest-logo.png"
              alt=""
              width="34"
              height="34"
              className="modal-logo"
            />
            <span className="modal-brand-title">ShopNest</span>
          </div>
          <button
            type="button"
            className="btn-close-circle"
            onClick={onClose}
            aria-label="Close sign in dialog"
          >
            ✕
          </button>
        </div>

        <h1 id="auth-modal-title" className="modal-heading">
          {isSignUp ? 'Create ShopNest Account' : 'Sign in to ShopNest'}
        </h1>
        <p className="modal-sub">
          {isSignUp
            ? 'Save your cart, track orders, and check out faster.'
            : 'Access your saved items, orders, and express checkout.'}
        </p>

        <div className="auth-tabs" role="tablist" aria-label="Account mode">
          <button
            type="button"
            role="tab"
            aria-selected={!isSignUp}
            className={`auth-tab ${!isSignUp ? 'active' : ''}`}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isSignUp}
            className={`auth-tab ${isSignUp ? 'active' : ''}`}
            onClick={() => {
              setMode('signup');
              setError('');
            }}
          >
            Create Account
          </button>
        </div>

        {error && (
          <div className="form-error" role="alert" aria-live="polite">
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="form-group">
              <label htmlFor="auth-name">Full Name</label>
              <input
                id="auth-name"
                name="name"
                type="text"
                placeholder="Piyush Nipane"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                autoFocus
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="auth-email">Email Address</label>
            <input
              id="auth-email"
              name="email"
              type="email"
              placeholder="demo@shopnest.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              spellCheck={false}
              autoFocus={!isSignUp}
              required
            />
          </div>

          <div className="form-group">
            <div className="pw-label-row">
              <label htmlFor="auth-password">Password</label>
              <button
                type="button"
                className="pw-toggle-btn"
                aria-pressed={showPassword}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <input
              id="auth-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              minLength={6}
              required
            />
          </div>

          <button type="submit" className="btn-primary-lg">
            {isSignUp ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div className="demo-box">
          <span>
            Demo User: <code>demo@shopnest.com</code> / <code>shopnest123</code>
          </span>
          <button type="button" className="btn-demo-fill" onClick={handleDemoLogin}>
            Instant Demo Login
          </button>
        </div>
      </div>
    </dialog>
  );
}
