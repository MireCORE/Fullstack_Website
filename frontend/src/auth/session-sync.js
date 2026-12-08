const SESSION_EVENT_KEY = 'pft_session_changed';

// Only a non-sensitive timestamp is shared between tabs; no session credential is stored.
export const announceSessionChange = () => {
  try {
    window.localStorage.setItem(SESSION_EVENT_KEY, String(Date.now()));
  } catch {
    // Cross-tab notification is optional when browser storage is unavailable.
  }
};

export const subscribeSessionChanges = (listener) => {
  const handleStorage = (event) => {
    if (event.key === SESSION_EVENT_KEY) listener();
  };
  window.addEventListener('storage', handleStorage);
  return () => window.removeEventListener('storage', handleStorage);
};

export const clearLegacyBrowserTokens = () => {
  // Remove credentials created by earlier app versions before cookie sessions were introduced.
  try { window.localStorage.removeItem('pft_auth_token'); } catch { /* storage can be disabled */ }
  try { window.sessionStorage.removeItem('pft_auth_token'); } catch { /* storage can be disabled */ }
};
