import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';
import { auth, isFirebaseConfigured } from './firebase/config';
import { createDemoJwt, decodeJwt } from './utils/jwt';
import './App.css';

const TOKEN_STORAGE_KEY = 'practical7_jwt_token';

function getInitialDemoSession() {
  if (isFirebaseConfigured) return null;
  const savedDemo = sessionStorage.getItem(TOKEN_STORAGE_KEY);
  if (!savedDemo) return null;

  const parsed = decodeJwt(savedDemo);
  if (parsed?.payload?.firebase?.sign_in_provider !== 'demo-local') return null;

  return {
    token: savedDemo,
    user: {
      uid: parsed.payload.sub,
      email: parsed.payload.email,
      displayName: parsed.payload.name,
    },
  };
}

export default function App() {
  const initialDemo = getInitialDemoSession();
  const [user, setUser] = useState(() => initialDemo?.user ?? null);
  const [jwtToken, setJwtToken] = useState(() => initialDemo?.token ?? '');
  const [isDemo, setIsDemo] = useState(() => Boolean(initialDemo));
  const [loadingAuth, setLoadingAuth] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const token = await currentUser.getIdToken();
        setUser(currentUser);
        setJwtToken(token);
        setIsDemo(false);
        sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
      } else {
        setUser(null);
        setJwtToken('');
        setIsDemo(false);
        sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      }
      setLoadingAuth(false);
    });

    return () => unsubscribe();
  }, []);

  function handleDemoLogin(email, displayName) {
    const token = createDemoJwt(email, displayName);
    const parsed = decodeJwt(token);
    setJwtToken(token);
    setIsDemo(true);
    setUser({
      uid: parsed.payload.sub,
      email,
      displayName,
    });
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  }

  async function handleRefreshToken() {
    if (isDemo && user) {
      const freshToken = createDemoJwt(user.email, user.displayName);
      setJwtToken(freshToken);
      sessionStorage.setItem(TOKEN_STORAGE_KEY, freshToken);
      return;
    }

    if (auth?.currentUser) {
      // Force-refresh Firebase JWT ID token
      const freshToken = await auth.currentUser.getIdToken(true);
      setJwtToken(freshToken);
      sessionStorage.setItem(TOKEN_STORAGE_KEY, freshToken);
    }
  }

  async function handleLogout() {
    if (isDemo) {
      setUser(null);
      setJwtToken('');
      setIsDemo(false);
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      return;
    }

    if (auth) {
      await signOut(auth);
    }
  }

  return (
    <main className="page-shell">
      {loadingAuth ? (
        <div className="loading-card" role="status">
          Verifying authentication session...
        </div>
      ) : user && jwtToken ? (
        <Dashboard
          user={user}
          jwtToken={jwtToken}
          isDemo={isDemo}
          onRefreshToken={handleRefreshToken}
          onLogout={handleLogout}
        />
      ) : (
        <AuthForm onDemoLogin={handleDemoLogin} />
      )}
    </main>
  );
}
