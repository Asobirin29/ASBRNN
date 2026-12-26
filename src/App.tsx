import { useState, useEffect, useCallback, useRef } from 'react';
import type { Project } from './types/portfolio';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import { NewsDataProvider } from './context/NewsDataContext';
import { MusicProvider, useMusic } from './context/MusicContext';
import { ProjectCaseStudyModal } from './components/projects/ProjectCaseStudyModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ComputerLauncher, type LauncherProgram } from './components/launcher/ComputerLauncher';
import { NewsJournalApp } from './components/news/NewsJournalApp';
import { RetroMusicPlayer } from './components/music/RetroMusicPlayer';
import { RetroTemplate } from './templates';

type AppRoute =
  | { view: 'launcher' }
  | { view: 'portfolio' }
  | { view: 'news'; slug: string | null }
  | { view: 'admin' };

const PORTFOLIO_ANCHORS = new Set([
  '#launchpad',
  '#projects',
  '#capabilities',
  '#career',
  '#contact',
]);

function parseHashRoute(rawHash: string): AppRoute {
  const hash = (rawHash || '').trim();
  if (!hash || hash === '#' || hash === '#/') {
    return { view: 'launcher' };
  }
  if (hash === '#/admin' || hash === '#admin') {
    return { view: 'admin' };
  }
  if (hash === '#/portfolio' || hash.startsWith('#/portfolio/') || PORTFOLIO_ANCHORS.has(hash)) {
    return { view: 'portfolio' };
  }
  if (hash === '#/news' || hash === '#/news/') {
    return { view: 'news', slug: null };
  }
  if (hash.startsWith('#/news/')) {
    const slug = decodeURIComponent(hash.slice('#/news/'.length)).replace(/\/+$/, '');
    return { view: 'news', slug: slug || null };
  }
  return { view: 'launcher' };
}

interface PortfolioSiteProps {
  skipBoot: boolean;
  onNavigateToComputer: () => void;
  onNavigateToNews: () => void;
}

function PortfolioSite({
  skipBoot,
  onNavigateToComputer,
  onNavigateToNews,
}: PortfolioSiteProps) {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  return (
    <>
      <RetroTemplate
        onOpenProject={setActiveModalProject}
        onNavigateToComputer={onNavigateToComputer}
        onNavigateToNews={onNavigateToNews}
        skipBoot={skipBoot}
      />

      <ProjectCaseStudyModal
        project={activeModalProject}
        isOpen={!!activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </>
  );
}

function AppShell() {
  const { isPlaying } = useMusic();
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute(window.location.hash));
  const [skipPortfolioBoot, setSkipPortfolioBoot] = useState<boolean>(false);
  const [launcherAutoPoweredOn, setLauncherAutoPoweredOn] = useState<boolean>(false);
  const lastNonAdminHashRef = useRef<string>(
    window.location.hash === '#/admin' || window.location.hash === '#admin'
      ? ''
      : window.location.hash
  );

  const navigateHash = useCallback((nextHash: string, options?: { fromLauncher?: boolean }) => {
    if (options?.fromLauncher) {
      setSkipPortfolioBoot(true);
    } else if (nextHash === '' || nextHash === '#/') {
      setSkipPortfolioBoot(false);
    }

    if (nextHash !== '#/admin' && nextHash !== '#admin') {
      lastNonAdminHashRef.current = nextHash;
    }

    if (nextHash === '') {
      if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
      setRoute({ view: 'launcher' });
      return;
    }

    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(parseHashRoute(nextHash));
  }, []);

  useEffect(() => {
    const handler = () => {
      const parsed = parseHashRoute(window.location.hash);
      if (parsed.view !== 'admin') {
        lastNonAdminHashRef.current = window.location.hash;
      }
      setRoute(parsed);
    };
    window.addEventListener('hashchange', handler);
    window.addEventListener('popstate', handler);
    return () => {
      window.removeEventListener('hashchange', handler);
      window.removeEventListener('popstate', handler);
    };
  }, []);

  // Shortcut Ctrl+Shift+A (or Cmd+Shift+A) to access admin panel from any page
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        const isAdmin = window.location.hash === '#/admin' || window.location.hash === '#admin';
        if (isAdmin) {
          navigateHash(lastNonAdminHashRef.current || '');
        } else {
          navigateHash('#/admin');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigateHash]);

  const handleSelectProgramFromLauncher = useCallback(
    (program: LauncherProgram) => {
      if (program === 'portfolio') {
        navigateHash('#/portfolio', { fromLauncher: true });
      } else {
        navigateHash('#/news', { fromLauncher: true });
      }
    },
    [navigateHash]
  );

  const goToComputer = useCallback(() => {
    setLauncherAutoPoweredOn(true);
    navigateHash('');
  }, [navigateHash]);

  const goToPortfolio = useCallback(() => {
    navigateHash('#/portfolio', { fromLauncher: true });
  }, [navigateHash]);

  const goToNews = useCallback(() => {
    navigateHash('#/news');
  }, [navigateHash]);

  const handleSelectArticle = useCallback(
    (slug: string | null) => {
      navigateHash(slug ? `#/news/${encodeURIComponent(slug)}` : '#/news');
    },
    [navigateHash]
  );

  const goBackFromAdmin = useCallback(() => {
    navigateHash(lastNonAdminHashRef.current || '');
  }, [navigateHash]);

  const hideMusicPlayer =
    route.view === 'admin' || (route.view === 'launcher' && !isPlaying);

  return (
    <>
      {route.view === 'admin' && <AdminDashboard onBack={goBackFromAdmin} />}

      {route.view === 'launcher' && (
        <ComputerLauncher
          initialPoweredOn={launcherAutoPoweredOn}
          onSelectProgram={handleSelectProgramFromLauncher}
        />
      )}

      {route.view === 'portfolio' && (
        <PortfolioSite
          skipBoot={skipPortfolioBoot}
          onNavigateToComputer={goToComputer}
          onNavigateToNews={goToNews}
        />
      )}

      {route.view === 'news' && (
        <NewsJournalApp
          activeSlug={route.slug}
          onSelectArticle={handleSelectArticle}
          onNavigateToComputer={goToComputer}
          onNavigateToPortfolio={goToPortfolio}
        />
      )}

      <RetroMusicPlayer
        hasBottomTaskbar={route.view === 'portfolio'}
        hidden={hideMusicPlayer}
      />
    </>
  );
}

export function App() {
  return (
    <PortfolioDataProvider>
      <NewsDataProvider>
        <MusicProvider>
          <AppShell />
        </MusicProvider>
      </NewsDataProvider>
    </PortfolioDataProvider>
  );
}

export default App;
