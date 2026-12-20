import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { api } from './api';
import HomePage from './pages/HomePage';
import DayPage from './pages/DayPage';
import FlashcardsPage from './pages/FlashcardsPage';
import SearchPage from './pages/SearchPage';
import ReferencePage from './pages/ReferencePage';
import DashboardPage from './pages/DashboardPage';
import ExamPage from './pages/ExamPage';
import {
  BookOpen, Search, BarChart3, Layers, Terminal, BookMarked, MessageSquare,
  Sun, Moon, CheckCircle2, Menu, X, ChevronDown, ChevronRight
} from 'lucide-react';

function useIsMobile(query = '(max-width: 768px)') {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return isMobile;
}

function AppShell() {
  const [roadmap, setRoadmap] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openModules, setOpenModules] = useState({});
  const [scrollToDayRequest, setScrollToDayRequest] = useState(null);
  const location = useLocation();
  const isMobile = useIsMobile();
  const activeDayRef = useRef(null);
  const mainContentRef = useRef(null);

  const loadRoadmap = () => {
    api.getRoadmap().then(setRoadmap).catch(console.error);
  };

  useEffect(() => { loadRoadmap(); }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const dayMatch = location.pathname.match(/^\/day\/(\d+)/);
  const activeDayNumber = dayMatch ? Number(dayMatch[1]) : null;
  const activeDayObj = (roadmap?.days || []).find((d) => d.dayNumber === activeDayNumber);

  // Default accordion state: open only the module containing the active day (or first module)
  useEffect(() => {
    if (!roadmap?.modules?.length) return;
    if (activeDayObj?.moduleId) {
      setOpenModules({ [activeDayObj.moduleId]: true });
    } else if (Object.keys(openModules).length === 0) {
      setOpenModules({ [roadmap.modules[0].id]: true });
    }
  }, [roadmap, activeDayObj?.moduleId]);

  // Lock body scroll & handle Escape key when mobile drawer is open
  useEffect(() => {
    if (!isMobile || !mobileNavOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileNavOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    // Ensure active module is expanded and scroll active day into view
    if (activeDayObj?.moduleId) {
      setOpenModules((prev) => ({ ...prev, [activeDayObj.moduleId]: true }));
    }
    const raf = requestAnimationFrame(() => {
      activeDayRef.current?.scrollIntoView({ block: 'center', behavior: 'auto' });
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      cancelAnimationFrame(raf);
    };
  }, [isMobile, mobileNavOpen, activeDayObj?.moduleId]);

  // Close mobile drawer if viewport grows to desktop
  useEffect(() => {
    if (!isMobile && mobileNavOpen) setMobileNavOpen(false);
  }, [isMobile, mobileNavOpen]);

  const toggleModule = (moduleId) => {
    setOpenModules((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const handleSelectDay = (dayNumber) => {
    setMobileNavOpen(false);
    setScrollToDayRequest({ dayNumber, ts: Date.now() });
  };

  const handleDayContentReady = (loadedDayNumber) => {
    if (!scrollToDayRequest || scrollToDayRequest.dayNumber !== loadedDayNumber) return;
    setScrollToDayRequest(null);
    requestAnimationFrame(() => {
      mainContentRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  };

  const daysByModule = {};
  for (const d of roadmap?.days || []) {
    const key = d.moduleId || 'extra';
    daysByModule[key] = daysByModule[key] || [];
    daysByModule[key].push(d);
  }

  const mobileBarLabel = activeDayObj
    ? `Ngày ${activeDayObj.dayNumber}: ${activeDayObj.title}`
    : activeDayNumber
      ? `Ngày ${activeDayNumber}`
      : 'Chọn ngày học (70 ngày)';

  return (
    <div className="app-shell">
      {isMobile && (
        <div className="mobile-day-bar no-print">
          <button
            type="button"
            className="mobile-day-trigger"
            aria-expanded={mobileNavOpen}
            aria-controls="course-sidebar"
            onClick={() => setMobileNavOpen((v) => !v)}
          >
            <BookOpen size={18} color="var(--primary)" className="mobile-bar-icon" />
            <span className="mobile-bar-title">{mobileBarLabel} ▾</span>
            <Menu size={20} className="mobile-bar-icon" />
          </button>
        </div>
      )}

      {isMobile && mobileNavOpen && (
        <div
          className="sidebar-overlay"
          aria-hidden="true"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <aside
        id="course-sidebar"
        className={`sidebar${isMobile && mobileNavOpen ? ' open' : ''}`}
        role={isMobile ? 'dialog' : undefined}
        aria-modal={isMobile && mobileNavOpen ? true : undefined}
        aria-label="Danh sách ngày học"
      >
        <div className="sidebar-header">
          <Link
            to="/"
            onClick={() => setMobileNavOpen(false)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text)' }}
          >
            <BookOpen size={20} color="var(--primary)" /> DevOps 70 Ngày
          </Link>
          {isMobile && (
            <button
              type="button"
              className="btn btn-sm sidebar-close-btn"
              aria-label="Đóng danh sách ngày học"
              onClick={() => setMobileNavOpen(false)}
            >
              <X size={18} />
            </button>
          )}
        </div>

        {(roadmap?.modules || []).map((m) => {
          const isOpen = !!openModules[m.id];
          return (
            <div key={m.id} className="sidebar-module">
              <button
                type="button"
                className="sidebar-module-toggle"
                aria-expanded={isOpen}
                onClick={() => toggleModule(m.id)}
              >
                <span className="sidebar-module-title">{m.code} · {m.title}</span>
                {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
              </button>
              {isOpen && (
                <div className="sidebar-module-days">
                  {(daysByModule[m.id] || []).map((d) => {
                    const active = location.pathname === `/day/${d.dayNumber}`;
                    return (
                      <Link
                        key={d.dayNumber}
                        ref={active ? activeDayRef : null}
                        to={`/day/${d.dayNumber}`}
                        onClick={() => handleSelectDay(d.dayNumber)}
                        className={`sidebar-day-link${active ? ' active' : ''}`}
                      >
                        <span>Ngày {d.dayNumber}: {d.title}</span>
                        {d.completed && <CheckCircle2 size={14} color="var(--success)" style={{ flexShrink: 0 }} />}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </aside>

      <div className="main-area">
        <header className="topbar">
          <nav className="nav-links">
            <Link to="/" className="btn btn-sm">Lộ trình</Link>
            <Link to="/flashcards" className="btn btn-sm"><Layers size={14} /> Flashcards</Link>
            <Link to="/search" className="btn btn-sm"><Search size={14} /> Tìm kiếm</Link>
            <Link to="/cheatsheet" className="btn btn-sm"><Terminal size={14} /> Cheat Sheet</Link>
            <Link to="/glossary" className="btn btn-sm"><BookMarked size={14} /> Thuật ngữ</Link>
            <Link to="/interviews" className="btn btn-sm"><MessageSquare size={14} /> Phỏng vấn</Link>
            <Link to="/dashboard" className="btn btn-sm"><BarChart3 size={14} /> Dashboard</Link>
          </nav>
          <button type="button" className="btn btn-sm" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </header>

        <main ref={mainContentRef} className="content-wrap">
          <Routes>
            <Route path="/" element={<HomePage roadmap={roadmap} />} />
            <Route
              path="/day/:dayNumber"
              element={<DayPage onProgressChange={loadRoadmap} onDayRendered={handleDayContentReady} />}
            />
            <Route path="/flashcards" element={<FlashcardsPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/cheatsheet" element={<ReferencePage mode="cheatsheet" />} />
            <Route path="/glossary" element={<ReferencePage mode="glossary" />} />
            <Route path="/interviews" element={<ReferencePage mode="interviews" />} />
            <Route path="/dashboard" element={<DashboardPage onProgressChange={loadRoadmap} />} />
            <Route path="/exam/:scopeType/:scopeId" element={<ExamPage onProgressChange={loadRoadmap} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
