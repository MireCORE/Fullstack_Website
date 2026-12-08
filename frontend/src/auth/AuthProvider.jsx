import { useCallback, useEffect, useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { api, setUnauthorizedHandler } from '@/api';
import { env } from '@/config/env';
import { queryKeys } from '@/lib/queryKeys';
import { AuthContext } from './auth-context';
import { announceSessionChange, clearLegacyBrowserTokens, subscribeSessionChanges } from './session-sync';
import { useIdleTimeout } from './useIdleTimeout';
import SessionTimeoutDialog from './SessionTimeoutDialog';

export default function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  // The browser cannot read the HttpOnly session cookie. Start by asking the API
  // whether a valid session exists; do not persist JWTs in localStorage/sessionStorage.
  const [sessionActive, setSessionActive] = useState(true);
  const sessionActiveRef = useRef(sessionActive);
  const [persistent, setPersistent] = useState(false);
  const [endReason, setEndReason] = useState(null);

  useEffect(() => {
    clearLegacyBrowserTokens();
    sessionActiveRef.current = sessionActive;
  }, [sessionActive]);

  const resetCache = useCallback(() => {
    queryClient.cancelQueries();
    queryClient.clear();
  }, [queryClient]);

  const clearLocalSession = useCallback((reason = 'signed-out', announce = true) => {
    resetCache();
    setSessionActive(false);
    sessionActiveRef.current = false;
    setPersistent(false);
    setEndReason(reason);
    if (announce) announceSessionChange();
  }, [resetCache]);

  const profileQuery = useQuery({
    queryKey: queryKeys.auth.profile,
    queryFn: ({ signal }) => api.auth.profile({ signal }),
    enabled: sessionActive,
    staleTime: 60_000,
    retry: false,
  });

  useEffect(() => {
    if (sessionActiveRef.current && profileQuery.isError && profileQuery.error?.status === 401) {
      clearLocalSession('signed-out', false);
    }
  }, [profileQuery.isError, profileQuery.error, clearLocalSession]);

  const user = sessionActive ? profileQuery.data?.data?.user ?? null : null;
  const session = sessionActive ? profileQuery.data?.session ?? null : null;

  let status = 'unauthenticated';
  if (sessionActive) {
    if (user) status = 'authenticated';
    else if (profileQuery.isPending || profileQuery.isFetching && !profileQuery.isError) status = 'loading';
    else if (profileQuery.isError) status = 'error';
  }

  const startSession = useCallback((response) => {
    if (!response?.data?.user || !response?.session?.expiresAt) {
      throw new Error('The server did not return a valid session. Please try again.');
    }
    resetCache();
    sessionActiveRef.current = true;
    setSessionActive(true);
    setPersistent(Boolean(response.session.persistent));
    setEndReason(null);
    queryClient.setQueryData(queryKeys.auth.profile, response);
    announceSessionChange();
  }, [queryClient, resetCache]);

  const signIn = useCallback(async ({ email, password, remember }) => {
    startSession(await api.auth.login({ email, password, remember }));
  }, [startSession]);

  const signUp = useCallback(async ({ name, email, password, remember }) => {
    startSession(await api.auth.register({ name, email, password, remember }));
  }, [startSession]);

  const signOut = useCallback(async (reason = 'signed-out') => {
    try {
      await api.auth.logout();
    } catch {
      // Local state is cleared even if the network is unavailable; the server cookie expires naturally.
    }
    clearLocalSession(reason);
  }, [clearLocalSession]);

  const signOutEverywhere = useCallback(async () => {
    await api.auth.logoutAll();
    clearLocalSession('signed-out');
  }, [clearLocalSession]);

  // A 401 from a protected API call ends the current browser session.
  useEffect(() => setUnauthorizedHandler(() => {
    if (sessionActiveRef.current) clearLocalSession('expired', false);
  }), [clearLocalSession]);

  // Re-check the HttpOnly cookie when another tab signs in or out. The broadcast
  // contains only a timestamp; credentials never enter Web Storage.
  useEffect(() => subscribeSessionChanges(() => {
    resetCache();
    sessionActiveRef.current = true;
    setSessionActive(true);
    setPersistent(false);
  }), [resetCache]);

  const sessionExpiry = session?.expiresAt ? new Date(session.expiresAt).getTime() : null;
  useEffect(() => {
    if (status !== 'authenticated' || !Number.isFinite(sessionExpiry)) return undefined;
    const delay = Math.max(0, sessionExpiry - Date.now());
    const timer = window.setTimeout(() => clearLocalSession('expired', false), Math.min(delay, 2 ** 31 - 1));
    return () => window.clearTimeout(timer);
  }, [status, sessionExpiry, clearLocalSession]);

  const idle = useIdleTimeout({
    enabled: status === 'authenticated',
    timeoutMs: env.idleTimeoutMinutes * 60_000,
    warningMs: env.idleWarningSeconds * 1_000,
    onTimeout: () => { void signOut('idle'); },
  });

  const value = {
    status,
    user,
    isAuthenticated: status === 'authenticated',
    isAdmin: user?.role === 'admin',
    isPersistentSession: Boolean(session?.persistent ?? persistent),
    tokenExpiresAt: sessionExpiry ? new Date(sessionExpiry) : null,
    sessionError: profileQuery.error,
    isRetryingSession: profileQuery.isFetching,
    endReason,
    clearEndReason: () => setEndReason(null),
    retrySession: () => profileQuery.refetch(),
    signIn,
    signUp,
    signOut,
    signOutEverywhere,
  };

  return (
    <AuthContext value={value}>
      {children}
      <SessionTimeoutDialog
        open={idle.secondsLeft !== null}
        secondsLeft={idle.secondsLeft ?? 0}
        onStay={idle.stayActive}
        onSignOut={() => { void signOut('signed-out'); }}
      />
    </AuthContext>
  );
}
