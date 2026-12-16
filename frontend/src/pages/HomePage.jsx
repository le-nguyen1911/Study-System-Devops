import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, CheckCircle2, Clock, Award } from 'lucide-react';

export default function HomePage({ roadmap }) {
  if (!roadmap) return <div className="card">Đang tải lộ trình...</div>;

  const pct = roadmap.totalDays > 0 ? Math.round((roadmap.completedDays * 100) / roadmap.totalDays) : 0;
  const daysByModule = {};
  const ungroupedDays = [];

  for (const d of roadmap.days || []) {
    if (d.moduleId) {
      daysByModule[d.moduleId] = daysByModule[d.moduleId] || [];
      daysByModule[d.moduleId].push(d);
    } else {
      ungroupedDays.push(d);
    }
  }

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ margin: '0 0 0.25rem 0' }}>Lộ trình DevOps 70 Ngày</h1>
            <p style={{ margin: 0, color: 'var(--muted)' }}>
              4–5 giờ mỗi ngày · Lý thuyết, Lab thực hành, ≥12 Bài tập, Mindset, Trắc nghiệm & Flashcards
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Link to={`/day/${roadmap.nextDayNumber || 1}`} className="btn btn-primary">
              <PlayCircle size={17} /> Tiếp tục học (Ngày {roadmap.nextDayNumber || 1})
            </Link>
            <Link to="/exam/final/all" className="btn">
              <Award size={17} /> Thi cuối khóa (bấm giờ)
            </Link>
          </div>
        </div>

        <div style={{ marginTop: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.35rem' }}>
            <span>Tiến độ tổng thể</span>
            <strong>{roadmap.completedDays}/{roadmap.totalDays} ngày ({pct}%)</strong>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {(roadmap.modules || []).map((m) => {
        const mDays = daysByModule[m.id] || [];
        const mDone = mDays.filter((d) => d.completed).length;
        return (
          <div key={m.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <span className="badge">{m.code}</span>
                <h3 style={{ margin: '0.35rem 0' }}>{m.title}</h3>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem' }}>{m.description}</p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span className="badge">{mDone}/{mDays.length} ngày</span>
                <Link to={`/exam/module/${m.code}`} className="btn btn-sm">Thi {m.code}</Link>
              </div>
            </div>

            {mDays.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '0.5rem', marginTop: '0.75rem' }}>
                {mDays.map((d) => (
                  <Link
                    key={d.dayNumber}
                    to={`/day/${d.dayNumber}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.55rem 0.75rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      background: 'var(--surface-2)',
                      color: 'var(--text)',
                    }}
                  >
                    {d.completed ? <CheckCircle2 size={16} color="var(--success)" /> : <Clock size={16} color="var(--muted)" />}
                    <span style={{ fontSize: '0.88rem' }}>
                      <strong>Ngày {d.dayNumber}:</strong> {d.title}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {ungroupedDays.length > 0 && (
        <div className="card">
          <h3>Tuần 9–10: Mini-Project, Capstone & Thi cuối khóa</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '0.5rem', marginTop: '0.75rem' }}>
            {ungroupedDays.map((d) => (
              <Link key={d.dayNumber} to={`/day/${d.dayNumber}`} className="btn">
                Ngày {d.dayNumber}: {d.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
