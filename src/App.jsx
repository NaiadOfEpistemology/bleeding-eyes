import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import PoemsList from './components/PoemsList';
import PoemView from './components/PoemView';
import './App.css';
import { useEffect, useState } from 'react';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className="site-shell">

        <header className="site-header">
          <NavLink to="/" className="site-brand">
            <span className="site-name">BLEEDING EYES</span>
          </NavLink>

          <nav className="site-nav">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
              end
            >
              ARCHIVE
            </NavLink>

            <NavLink
              to="/poem/about-me"
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              ABOUT
            </NavLink>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="theme-toggle"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? '○' : '●'}
            </button>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<PoemsList />} />
            <Route path="/poem/:id" element={<PoemView />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <span>BLEEDING EYES</span>
          <span>TM / 2026</span>
        </footer>

      </div>
    </BrowserRouter>
  );
}