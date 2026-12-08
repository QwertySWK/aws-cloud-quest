import { useCallback, useEffect, useState } from 'react';
import {
  getSettings,
  getUser,
  handleAuthCallback,
  login as identityLogin,
  logout as identityLogout,
  oauthLogin as identityOauthLogin,
  signup as identitySignup,
  type AuthProvider,
  type Settings,
  type User,
} from '@netlify/identity';

export type OAuthProviderKey = 'google' | 'github' | 'gitlab' | 'bitbucket';

const OAUTH_PROVIDERS: OAuthProviderKey[] = ['google', 'github', 'gitlab', 'bitbucket'];

export interface AuthState {
  user: User | null;
  loading: boolean;
  isIdentityAvailable: boolean;
  settings: Settings | null;
  oauthProviders: OAuthProviderKey[];
  signup: (email: string, password: string, displayName: string) => Promise<{ needsConfirmation: boolean }>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  oauthLogin: (provider: OAuthProviderKey) => void;
  refreshUser: () => Promise<void>;
}

export function useAuth(): AuthState {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isIdentityAvailable, setIsIdentityAvailable] = useState(false);
  const [settings, setSettings] = useState<Settings | null>(null);

  const refreshUser = useCallback(async () => {
    try {
      const current = await getUser();
      setUser(current ?? null);
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function initIdentity() {
      // Netlify Identity does not run on localhost; avoid noisy 404s during local Vite dev
      const host = window.location.hostname;
      if (host === 'localhost' || host === '127.0.0.1') {
        if (active) {
          setIsIdentityAvailable(false);
          setLoading(false);
        }
        return;
      }

      try {
        // Mandatory on landing page to complete OAuth, confirmation, recovery, or invite tokens
        await handleAuthCallback().catch(() => null);

        const [fetchedSettings, currentUser] = await Promise.all([
          getSettings(),
          getUser().catch(() => null),
        ]);

        if (!active) return;
        setSettings(fetchedSettings);
        setIsIdentityAvailable(true);
        setUser(currentUser ?? null);
      } catch {
        if (!active) return;
        setIsIdentityAvailable(false);
        setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    void initIdentity();
    return () => {
      active = false;
    };
  }, []);

  const signup = useCallback(async (email: string, password: string, displayName: string) => {
    const created = await identitySignup(email, password, { full_name: displayName.trim() });
    const confirmed = Boolean(created?.confirmedAt) || Boolean(settings?.autoconfirm);
    if (confirmed) {
      await identityLogin(email, password).catch(() => null);
      await refreshUser();
      return { needsConfirmation: false };
    }
    return { needsConfirmation: true };
  }, [refreshUser, settings?.autoconfirm]);

  const login = useCallback(async (email: string, password: string) => {
    await identityLogin(email, password);
    await refreshUser();
  }, [refreshUser]);

  const logout = useCallback(async () => {
    await identityLogout();
    setUser(null);
  }, []);

  const oauthLogin = useCallback((provider: OAuthProviderKey) => {
    identityOauthLogin(provider as AuthProvider);
  }, []);

  const oauthProviders = settings
    ? OAUTH_PROVIDERS.filter((p) => Boolean(settings.providers[p]))
    : [];

  return {
    user,
    loading,
    isIdentityAvailable,
    settings,
    oauthProviders,
    signup,
    login,
    logout,
    oauthLogin,
    refreshUser,
  };
}
