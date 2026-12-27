import { useEffect, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { Home, Work, About, Contact } from './pages';

const routes = [
  { path: '/', label: 'Intro', Page: Home },
  { path: '/work', label: 'Work', Page: Work },
  { path: '/about', label: 'About', Page: About },
  { path: '/contact', label: 'Contact', Page: Contact },
];

function morph(update: () => void) {
  if (document.startViewTransition) document.startViewTransition(() => flushSync(update));
  else update();
}

function savedTheme() {
  try { return localStorage.getItem('theme') || 'light'; } catch { return 'light'; }
}

export default function App() {
  const [path, setPath] = useState(location.pathname);
  const [theme, setTheme] = useState(savedTheme);
  const { Page, label } = routes.find(r => r.path === path) ?? routes[0];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* storage blocked */ }
  }, [theme]);

  useEffect(() => {
    const onPop = () => morph(() => setPath(location.pathname));
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, []);

  const go = (e: MouseEvent, to: string) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (to === path) return;
    history.pushState(null, '', to);
    morph(() => { setPath(to); scrollTo({ top: 0, behavior: 'instant' }); });
  };

  return (
    <>
      <nav>
        {routes.map(r => (
          <a key={r.path} href={r.path} onClick={e => go(e, r.path)}
             aria-current={r.label === label ? 'page' : undefined}>{r.label}</a>
        ))}
        <button onClick={() => morph(() => setTheme(theme === 'light' ? 'dark' : 'light'))}>
          {theme === 'light' ? 'Dark' : 'Light'} mode
        </button>
      </nav>
      <main><Page go={go} /></main>
    </>
  );
}