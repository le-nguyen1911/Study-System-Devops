import React, { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { api } from './api';
import HomePage from './pages/HomePage';
import DayPage from './pages/DayPage';
import FlashcardsPage from './pages/FlashcardsPage';
import SearchPage from './pages/SearchPage';
import ReferencePage from './pages/ReferencePage';
import DashboardPage from './pages/DashboardPage';
import ExamPage from './pages/ExamPage';
import { BookOpen, Search, BarChart3, Layers, Terminal, BookMarked, MessageSquare, Sun, Moon, CheckCircle2 } from 'lucide-react';

function AppShell() {
  const [roadmap, setRoadmap] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const location = useLocation();

  const loadRoadmap = () => {
    api.getRoadmap().then(setRoadmap).catch(console.error);
  };

  useEffect(() => { loadRoadmap(); }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const daysByModule = {};
  for (const d of roadmap?.days || []) {
    const key = d.moduleId || 'extra';
    daysByModule[key] = daysByModule[key] || [];
    daysByModule[key].push(d);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text)' }}>
          <BookOpen size={20} color="var(--primary)" /> DevOps 70 Ngày
        </Link>

        {(roadmap?.modules || []).map((m) => (
          <div key={m.id} style={{ marginBottom: '0.85rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
              {m.code} · {m.title}
            </div>
            {(daysByModule[m.id] || []).map((d) => {
              const active = location.pathname === `/day/${d.dayNumber}`;
              return (
                <Link
                  key={d.dayNumber}
                  to={`/day/${d.dayNumber}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.3rem 0.5rem',
                    borderRadius: '6px',
                    fontSize: '0.86rem',
                    background: active ? 'var(--primary-soft)' : 'transparent',
                    color: 'var(--text)',
                  }}
                >
                  <span>Ngày {d.dayNumber}: {d.title}</span>
                  {d.completed && <CheckCircle2 size={14} color="var(--success)" />}
                </Link>
              );
            })}
          </div>
        ))}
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

        <main className="content-wrap">
          <Routes>
            <Route path="/" element={<HomePage roadmap={roadmap} />} />
            <Route path="/day/:dayNumber" element={<DayPage onProgressChange={loadRoadmap} />} />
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
