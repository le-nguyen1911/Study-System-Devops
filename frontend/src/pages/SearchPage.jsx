import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { Search } from 'lucide-react';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    const data = await api.search(query);
    setResults(data);
  };

  return (
    <div>
      <div className="card">
        <h2>Tìm kiếm toàn văn (hỗ trợ tiếng Việt không dấu)</h2>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ví dụ: van hoa, docker volume, ansible vault, systemctl..."
            style={{ flex: 1, padding: '0.55rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border)' }}
          />
          <button type="submit" className="btn btn-primary"><Search size={16} /> Tìm</button>
        </form>
      </div>

      {results && (
        <>
          <div className="card">
            <h3>Bài học ({results.days.length})</h3>
            {results.days.map((d) => (
              <div key={d.dayNumber} style={{ marginBottom: '0.35rem' }}>
                <Link to={`/day/${d.dayNumber}`}>Ngày {d.dayNumber}: {d.title}</Link>
              </div>
            ))}
          </div>
          <div className="card">
            <h3>Bài tập ({results.exercises.length})</h3>
            {results.exercises.map((e) => (
              <div key={e.id} style={{ marginBottom: '0.35rem' }}>
                <Link to={`/day/${e.dayNumber}`}>Ngày {e.dayNumber} [{e.level}]: {e.title}</Link>
              </div>
            ))}
          </div>
          <div className="card">
            <h3>Thuật ngữ ({results.glossary.length}) & Cheat Sheet ({results.cheatsheet.length})</h3>
            {results.glossary.map((g) => <div key={g.id}><strong>{g.term}:</strong> {g.definitionMd}</div>)}
            {results.cheatsheet.map((c) => <div key={c.id}><code>{c.command}</code> — {c.descriptionMd}</div>)}
          </div>
        </>
      )}
    </div>
  );
}
