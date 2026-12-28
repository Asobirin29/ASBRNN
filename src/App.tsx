import { Component, useState, useEffect, useCallback, useRef, type ReactNode } from 'react';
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

function isAdminHash(hash: string): boolean {
  const trimmed = (hash || '').trim();
  return (
    trimmed === '#/admin' ||
    trimmed === '#admin' ||
    trimmed.startsWith('#/admin?') ||
    trimmed.startsWith('#admin?')
  );
}

function parseHashRoute(rawHash: string): AppRoute {
  const hash = (rawHash || '').trim();
  if (!hash || hash === '#' || hash === '#/') {
    return { view: 'launcher' };
  }
  if (isAdminHash(hash)) {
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

interface RouteErrorBoundaryProps {
  resetKey: string;
  onResetToNews: () => void;
  onResetToComputer: () => void;
  children: ReactNode;
}

interface RouteErrorBoundaryState {
  error: Error | null;
}

class RouteErrorBoundary extends Component<RouteErrorBoundaryProps, RouteErrorBoundaryState> {
  state: RouteErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): RouteErrorBoundaryState {
    return { error };
  }

  componentDidUpdate(prevProps: RouteErrorBoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-[#0b1120] text-[#e2e8f0] flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-2xl border border-red-500/40 bg-[#1e293b] p-6 space-y-4 shadow-xl">
            <h2 className="text-lg font-bold text-red-400">Terjadi Error saat Membuka Halaman</h2>
            <p className="text-xs font-mono bg-[#0f172a] border border-[#334155] rounded-xl p-3 text-red-200 break-words">
              {this.state.error.message || 'Unknown runtime error'}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  this.setState({ error: null });
                  this.props.onResetToNews();
                }}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold cursor-pointer"
              >
                Kembali ke News &amp; Notes
              </button>
              <button
                type="button"
                onClick={() => {
                  this.setState({ error: null });
                  this.props.onResetToComputer();
                }}
                className="px-4 py-2 rounded-xl bg-[#334155] hover:bg-[#475569] text-white text-xs font-semibold cursor-pointer"
              >
                Kembali ke Komputer
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppShell() {
  const { isPlaying } = useMusic();
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute(window.location.hash));
  const [skipPortfolioBoot, setSkipPortfolioBoot] = useState<boolean>(false);
  const [launcherAutoPoweredOn, setLauncherAutoPoweredOn] = useState<boolean>(false);
  const lastNonAdminHashRef = useRef<string>(
    isAdminHash(window.location.hash) ? '' : window.location.hash
  );

  const navigateHash = useCallback((nextHash: string, options?: { fromLauncher?: boolean }) => {
    if (options?.fromLauncher) {
      setSkipPortfolioBoot(true);
    } else if (nextHash === '' || nextHash === '#/') {
      setSkipPortfolioBoot(false);
    }

    if (!isAdminHash(nextHash)) {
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
        if (isAdminHash(window.location.hash)) {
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
        <RouteErrorBoundary
          resetKey={route.slug || 'index'}
          onResetToNews={goToNews}
          onResetToComputer={goToComputer}
        >
          <NewsJournalApp
            activeSlug={route.slug}
            onSelectArticle={handleSelectArticle}
            onNavigateToComputer={goToComputer}
            onNavigateToPortfolio={goToPortfolio}
          />
        </RouteErrorBoundary>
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
