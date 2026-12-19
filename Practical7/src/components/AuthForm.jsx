import { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import {
  auth,
  googleProvider,
  isFirebaseConfigured,
  mapFirebaseError,
} from '../firebase/config';

export default function AuthForm({ onDemoLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const isSignUp = mode === 'signup';

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMsg('');

    if (!isFirebaseConfigured) {
      setErrorMsg(
        'Firebase credentials are missing in .env. Add your Firebase keys or use Demo Mode below.'
      );
      return;
    }

    setSubmitting(true);
    try {
      if (isSignUp) {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (fullName.trim()) {
          await updateProfile(cred.user, { displayName: fullName.trim() });
        }
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
      // onAuthStateChanged in App.jsx automatically retrieves the Firebase JWT
    } catch (err) {
      setErrorMsg(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleLogin() {
    setErrorMsg('');
    if (!isFirebaseConfigured) {
      setErrorMsg('Add Firebase keys to .env to use Google Sign-In, or use Demo Mode.');
      return;
    }

    setSubmitting(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMsg(mapFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  }

  function handleDemoSubmit() {
    setErrorMsg('');
    const demoEmail = email.trim() || 'student@college.edu';
    const demoName = fullName.trim() || 'Piyush Nipane';
    onDemoLogin(demoEmail, demoName);
  }

  return (
    <section className="auth-card" aria-labelledby="auth-heading">
      <div className="brand-badge">
        <span className="badge-dot" aria-hidden="true" />
        <span>Firebase Auth + JWT</span>
      </div>

      <h1 id="auth-heading" className="auth-title">
        {isSignUp ? 'Create your account' : 'Welcome back'}
      </h1>
      <p className="auth-subtitle">
        {isSignUp
          ? 'Register with Firebase to receive a signed JWT ID token.'
          : 'Sign in with Firebase Authentication to verify your JWT session.'}
      </p>

      {/* Mode Switcher */}
      <div className="tab-switcher" role="tablist" aria-label="Authentication mode">
        <button
          type="button"
          role="tab"
          aria-selected={!isSignUp}
          className={`tab-btn ${!isSignUp ? 'active' : ''}`}
          onClick={() => {
            setMode('login');
            setErrorMsg('');
          }}
        >
          Sign in
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isSignUp}
          className={`tab-btn ${isSignUp ? 'active' : ''}`}
          onClick={() => {
            setMode('signup');
            setErrorMsg('');
          }}
        >
          Create account
        </button>
      </div>

      {!isFirebaseConfigured && (
        <div className="config-notice" role="status">
          <strong>Firebase .env not configured yet:</strong> Copy{' '}
          <code>.env.example</code> to <code>.env</code> and add your Firebase Web App
          keys for live cloud auth, or use <strong>Demo Sign In</strong> to preview the
          JWT workflow locally.
        </div>
      )}

      {errorMsg && (
        <div className="error-banner" role="alert" aria-live="polite">
          {errorMsg}
        </div>
      )}

      <form
        className="auth-form"
        onSubmit={handleSubmit}
        aria-labelledby="auth-heading"
      >
        {isSignUp && (
          <div className="form-group">
            <label htmlFor="full-name" className="form-label">
              Full name <span className="req-star" aria-hidden="true">*</span>
            </label>
            <input
              id="full-name"
              name="full-name"
              type="text"
              className="form-input"
              placeholder="e.g., Piyush Nipane"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
              enterKeyHint="next"
              required
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email address <span className="req-star" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-input"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            spellCheck={false}
            enterKeyHint="next"
            required
          />
        </div>

        <div className="form-group">
          <div className="label-row">
            <label htmlFor="password" className="form-label">
              Password <span className="req-star" aria-hidden="true">*</span>
            </label>
            <button
              type="button"
              className="toggle-pw-btn"
              aria-pressed={showPassword}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? 'Hide password' : 'Show password'}
            </button>
          </div>
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            className="form-input"
            placeholder={isSignUp ? 'At least 6 characters' : 'Enter your password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
            minLength={6}
            enterKeyHint="done"
            required
          />
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting
            ? 'Authenticating...'
            : isSignUp
            ? 'Create account'
            : 'Sign in'}
        </button>
      </form>

      <div className="divider">
        <span>or</span>
      </div>

      <div className="alt-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={handleGoogleLogin}
          disabled={submitting}
        >
          <svg className="google-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.49 14.97 0.5 12 0.5 7.39 0.5 3.41 3.14 1.48 7l3.66 2.84C6.01 7.21 8.76 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.72 2.89c2.17-2 3.7-4.96 3.7-8.71z"
            />
            <path
              fill="#FBBC05"
              d="M5.14 14.16A7.01 7.01 0 0 1 4.78 12c0-.75.13-1.48.36-2.16L1.48 7A11.49 11.49 0 0 0 0.25 12c0 1.86.44 3.62 1.23 5.16l3.66-3z"
            />
            <path
              fill="#34A853"
              d="M12 23.5c3.24 0 5.95-1.08 7.93-2.91l-3.72-2.89c-1.08.72-2.45 1.16-4.21 1.16-3.24 0-5.99-2.21-6.86-5.16L1.48 16.7C3.41 20.56 7.39 23.5 12 23.5z"
            />
          </svg>
          Continue with Google
        </button>

        {!isFirebaseConfigured && (
          <button
            type="button"
            className="btn-demo"
            onClick={handleDemoSubmit}
          >
            Demo Sign In (Local JWT Preview)
          </button>
        )}
      </div>
    </section>
  );
}
