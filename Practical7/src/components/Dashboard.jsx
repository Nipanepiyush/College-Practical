import { useState } from 'react';
import { decodeJwt, formatEpoch, isTokenExpired } from '../utils/jwt';

export default function Dashboard({
  user,
  jwtToken,
  isDemo,
  onRefreshToken,
  onLogout,
}) {
  const [copied, setCopied] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [apiStatus, setApiStatus] = useState(null);

  const decoded = decodeJwt(jwtToken);
  const expired = isTokenExpired(decoded?.payload);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(jwtToken);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleRefresh() {
    setRefreshing(true);
    try {
      await onRefreshToken();
    } finally {
      setRefreshing(false);
    }
  }

  function handleTestProtectedEndpoint() {
    if (!jwtToken || !decoded || expired) {
      setApiStatus({
        ok: false,
        message: '401 Unauthorized: Missing or expired Bearer JWT.',
      });
      return;
    }

    setApiStatus({
      ok: true,
      message: `200 OK: Verified Bearer JWT for "${decoded.payload.email || user.email}" (alg: ${decoded.header.alg}).`,
    });
  }

  return (
    <section className="dashboard" aria-labelledby="dashboard-heading">
      {/* Top User Session Header */}
      <header className="dash-header">
        <div>
          <div className="session-pill">
            <span className={`status-dot ${expired ? 'expired' : 'valid'}`} />
            <span>{isDemo ? 'Demo JWT Session' : 'Authenticated Firebase Session'}</span>
          </div>
          <h1 id="dashboard-heading" className="dash-title">
            Welcome, {user.displayName || user.email}
          </h1>
          <p className="dash-sub">
            Signed in as <strong>{user.email}</strong> &middot; UID:{' '}
            <code>{user.uid}</code>
          </p>
        </div>

        <button type="button" className="btn-logout" onClick={onLogout}>
          Sign out
        </button>
      </header>

      {/* Session Metadata */}
      <div className="claims-grid">
        <div className="info-tile">
          <span className="tile-label">Auth Provider</span>
          <strong className="tile-value">
            {decoded?.payload?.firebase?.sign_in_provider || 'password'}
          </strong>
        </div>
        <div className="info-tile">
          <span className="tile-label">Token Status</span>
          <strong className={`tile-value ${expired ? 'text-danger' : 'text-success'}`}>
            {expired ? 'Expired' : 'Valid & Active'}
          </strong>
        </div>
        <div className="info-tile">
          <span className="tile-label">Issued At (iat)</span>
          <strong className="tile-value">{formatEpoch(decoded?.payload?.iat)}</strong>
        </div>
        <div className="info-tile">
          <span className="tile-label">Expires At (exp)</span>
          <strong className="tile-value">{formatEpoch(decoded?.payload?.exp)}</strong>
        </div>
      </div>

      {/* Raw JWT Token Inspector */}
      <div className="panel">
        <div className="panel-head">
          <h2>Firebase ID Token (JWT)</h2>
          <div className="panel-actions">
            <button type="button" className="btn-sm" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy JWT'}
            </button>
            <button
              type="button"
              className="btn-sm"
              onClick={handleRefresh}
              disabled={refreshing}
            >
              {refreshing ? 'Refreshing...' : 'Refresh Token'}
            </button>
          </div>
        </div>

        {decoded ? (
          <div className="jwt-raw-box" aria-label="Encoded JWT segments">
            <span className="jwt-header">{decoded.parts[0]}</span>.
            <span className="jwt-payload">{decoded.parts[1]}</span>.
            <span className="jwt-sig">{decoded.parts[2]}</span>
          </div>
        ) : (
          <p className="muted-note">No valid JWT found.</p>
        )}

        <div className="jwt-legend">
          <span>
            <i className="dot dot-header" /> Header
          </span>
          <span>
            <i className="dot dot-payload" /> Payload
          </span>
          <span>
            <i className="dot dot-sig" /> Signature
          </span>
        </div>
      </div>

      {/* Decoded JWT Header & Payload */}
      {decoded && (
        <div className="decoded-grid">
          <div className="panel">
            <h3>Decoded Header</h3>
            <pre className="json-pre">
              <code>{JSON.stringify(decoded.header, null, 2)}</code>
            </pre>
          </div>

          <div className="panel">
            <h3>Decoded Payload Claims</h3>
            <pre className="json-pre">
              <code>{JSON.stringify(decoded.payload, null, 2)}</code>
            </pre>
          </div>
        </div>
      )}

      {/* Protected API Route Verification */}
      <div className="panel">
        <div className="panel-head">
          <div>
            <h2>Protected API Authorization Test</h2>
            <p className="panel-desc">
              Simulates sending <code>Authorization: Bearer &lt;jwt&gt;</code> to a
              protected backend route.
            </p>
          </div>
          <button
            type="button"
            className="btn-primary btn-inline"
            onClick={handleTestProtectedEndpoint}
          >
            Test Protected Route
          </button>
        </div>

        {apiStatus && (
          <div
            className={`api-result ${apiStatus.ok ? 'ok' : 'fail'}`}
            role="status"
            aria-live="polite"
          >
            {apiStatus.message}
          </div>
        )}
      </div>
    </section>
  );
}
