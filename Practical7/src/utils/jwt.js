// Decode Base64URL string safely into UTF-8 text
function decodeBase64Url(segment) {
  const base64 = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

// Encode UTF-8 string into Base64URL (used only for local Demo mode)
function encodeBase64Url(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Parses a JWT string (header.payload.signature) for inspection in the UI.
 */
export function decodeJwt(token) {
  if (!token || typeof token !== 'string') return null;

  const parts = token.split('.');
  if (parts.length !== 3) return null;

  try {
    const header = JSON.parse(decodeBase64Url(parts[0]));
    const payload = JSON.parse(decodeBase64Url(parts[1]));
    return {
      header,
      payload,
      signature: parts[2],
      parts,
    };
  } catch {
    return null;
  }
}

export function isTokenExpired(payload) {
  if (!payload?.exp) return false;
  return payload.exp * 1000 <= Date.now();
}

export function formatEpoch(seconds) {
  if (!seconds) return 'N/A';
  return new Date(seconds * 1000).toLocaleString();
}

/**
 * Generates a simulated local JWT when Firebase .env keys are not yet configured,
 * allowing students to test the login + JWT dashboard flow immediately.
 */
export function createDemoJwt(email, displayName) {
  const nowSec = Math.floor(Date.now() / 1000);
  const header = {
    alg: 'HS256',
    typ: 'JWT',
    kid: 'local-demo-key-1',
  };
  const payload = {
    iss: 'https://securetoken.google.com/demo-practical7',
    aud: 'demo-practical7',
    auth_time: nowSec,
    user_id: 'demo_uid_' + Math.random().toString(36).slice(2, 10),
    sub: 'demo_uid_' + Math.random().toString(36).slice(2, 10),
    iat: nowSec,
    exp: nowSec + 3600,
    email,
    name: displayName || email.split('@')[0],
    email_verified: true,
    firebase: {
      sign_in_provider: 'demo-local',
    },
  };

  const encodedHeader = encodeBase64Url(JSON.stringify(header));
  const encodedPayload = encodeBase64Url(JSON.stringify(payload));
  const demoSignature = encodeBase64Url(`demo-signature-${nowSec}`);

  return `${encodedHeader}.${encodedPayload}.${demoSignature}`;
}
