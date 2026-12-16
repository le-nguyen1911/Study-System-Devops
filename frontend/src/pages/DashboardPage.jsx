import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { Download, Upload } from 'lucide-react';

export default function DashboardPage({ onProgressChange }) {
  const [stats, setStats] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');

  const load = () => api.getDashboard().then(setStats);
  useEffect(() => { load(); }, []);

  const handleExport = async () => {
    const data = await api.exportProgress();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `devops-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = await api.importProgress(JSON.parse(text));
    setStatusMsg(`Đã khôi phục ${res.importedDays} ngày và ${res.importedExercises} bài tập!`);
    load();
    if (onProgressChange) onProgressChange();
  };

  if (!stats) return <div className="card">Đang tải thống kê...</div>;

  const exPct = stats.totalExercises > 0 ? Math.round((stats.completedExercises * 100) / stats.totalExercises) : 0;

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2 style={{ margin: 0 }}>Dashboard Thống kê Học tập</h2>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="button" className="btn btn-sm" onClick={handleExport}>
              <Download size={14} /> Xuất tiến độ JSON
            </button>
            <label className="btn btn-sm" style={{ cursor: 'pointer' }}>
              <Upload size={14} /> Nhập tiến độ JSON
              <input type="file" accept=".json" onChange={handleImport} style={{ display: 'none' }} />
            </label>
          </div>
        </div>
        {statusMsg && <p style={{ color: 'var(--success)' }}>{statusMsg}</p>}
      </div>

      <div className="grid-stats" style={{ marginBottom: '1rem' }}>
        <div className="card">
          <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Streak học liên tục</div>
          <h2 style={{ margin: '0.25rem 0' }}>{stats.streak} ngày</h2>
        </div>
        <div className="card">
          <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Ngày đã hoàn thành</div>
          <h2 style={{ margin: '0.25rem 0' }}>{stats.completedDays}/{stats.totalDays}</h2>
        </div>
        <div className="card">
          <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Bài tập đã làm</div>
          <h2 style={{ margin: '0.25rem 0' }}>{stats.completedExercises}/{stats.totalExercises} ({exPct}%)</h2>
        </div>
      </div>

      <div className="card">
        <h3>Chủ đề yếu cần ôn lại (&lt; 70%)</h3>
        {stats.weakTopics.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>Chưa có chủ đề yếu nào.</p>
        ) : (
          <ul>
            {stats.weakTopics.map((w) => (
              <li key={w.dayNumber}>
                <Link to={`/day/${w.dayNumber}`}>Ngày {w.dayNumber}: {w.title}</Link> — Trung bình: <strong>{w.avgScore}%</strong>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="card">
        <h3>Lịch sử điểm trắc nghiệm gần đây</h3>
        {stats.recentScores.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>Chưa có lượt làm bài nào.</p>
        ) : (
          <table>
            <thead>
              <tr><th>Phạm vi</th><th>Điểm</th><th>Số câu đúng</th><th>Thời gian</th></tr>
            </thead>
            <tbody>
              {stats.recentScores.map((s, idx) => (
                <tr key={idx}>
                  <td>{s.scopeType}: {s.scopeId}</td>
                  <td><strong>{s.scorePercent}%</strong></td>
                  <td>{s.correctCount}/{s.totalQuestions}</td>
                  <td>{new Date(s.submittedAt).toLocaleString('vi-VN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
