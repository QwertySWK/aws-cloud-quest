import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | { kind: 'roadmap' }
  | { kind: 'module'; moduleId: string; mode: 'lessons' | 'boss'; stageIndex: number };

export function parseHash(rawHash: string): AppRoute {
  const cleaned = rawHash.replace(/^#/, '').replace(/\/+$/, '');
  if (!cleaned || cleaned === '/') {
    return { kind: 'roadmap' };
  }

  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;

  const bossMatch = /^\/module\/([^/]+)\/boss$/i.exec(normalized);
  if (bossMatch) {
    return {
      kind: 'module',
      moduleId: decodeURIComponent(bossMatch[1]),
      mode: 'boss',
      stageIndex: 0,
    };
  }

  const stageMatch = /^\/module\/([^/]+)\/stage\/(\d+)$/i.exec(normalized);
  if (stageMatch) {
    const parsedStageNum = Number.parseInt(stageMatch[2], 10);
    const stageIndex =
      Number.isFinite(parsedStageNum) && parsedStageNum >= 1 ? parsedStageNum - 1 : 0;
    return {
      kind: 'module',
      moduleId: decodeURIComponent(stageMatch[1]),
      mode: 'lessons',
      stageIndex,
    };
  }

  const moduleOnlyMatch = /^\/module\/([^/]+)$/i.exec(normalized);
  if (moduleOnlyMatch) {
    return {
      kind: 'module',
      moduleId: decodeURIComponent(moduleOnlyMatch[1]),
      mode: 'lessons',
      stageIndex: 0,
    };
  }

  return { kind: 'roadmap' };
}

export function formatHash(route: AppRoute): string {
  if (route.kind === 'roadmap') {
    return '#/';
  }
  const encodedId = encodeURIComponent(route.moduleId);
  if (route.mode === 'boss') {
    return `#/module/${encodedId}/boss`;
  }
  const stageNum = Math.max(1, Math.floor(route.stageIndex) + 1);
  return `#/module/${encodedId}/stage/${stageNum}`;
}

function getCurrentRoute(): AppRoute {
  if (typeof window === 'undefined') return { kind: 'roadmap' };
  return parseHash(window.location.hash);
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(getCurrentRoute);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getCurrentRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute, options?: { replace?: boolean }) => {
    const nextHash = formatHash(nextRoute);
    if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
      if (options?.replace) {
        window.history.replaceState(null, '', nextHash);
      } else {
        window.location.hash = nextHash;
      }
    }
    setRoute(parseHash(nextHash));
  }, []);

  return { route, navigate };
}
