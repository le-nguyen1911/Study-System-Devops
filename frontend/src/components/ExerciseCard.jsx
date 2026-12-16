import React, { useState } from 'react';
import MarkdownView from './MarkdownView';
import { api } from '../api';
import { CheckCircle2, Circle, Eye, EyeOff, Lightbulb, Save } from 'lucide-react';

const LEVEL_LABELS = {
  basic: 'Cơ bản',
  medium: 'Trung bình',
  advanced: 'Nâng cao',
  debug: 'Debug',
  scenario: 'Tình huống',
  project: 'Mini-project',
  weekly: 'Tổng hợp tuần',
};

export default function ExerciseCard({ exercise, onUpdated }) {
  const [showHint1, setShowHint1] = useState(false);
  const [showHint2, setShowHint2] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [answer, setAnswer] = useState(exercise.userAnswerMd || '');
  const [completed, setCompleted] = useState(Boolean(exercise.completed));
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const handleSave = async (nextCompleted) => {
    setSaving(true);
    try {
      await api.saveExerciseProgress(exercise.id, nextCompleted, answer);
      setCompleted(nextCompleted);
      setSavedMsg('Đã lưu!');
      setTimeout(() => setSavedMsg(''), 1500);
      if (onUpdated) onUpdated();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className={`badge badge-${exercise.level}`}>{LEVEL_LABELS[exercise.level] || exercise.level}</span>
          {exercise.isSupplement && <span className="badge">Bổ sung</span>}
          {!exercise.isVerified && <span className="badge" title="Chưa chạy thử trong sandbox">chưa kiểm chứng</span>}
          <strong>Bài {exercise.orderIndex}: {exercise.title}</strong>
        </div>
        <button
          type="button"
          className={`btn btn-sm ${completed ? 'btn-success' : ''}`}
          disabled={saving}
          onClick={() => handleSave(!completed)}
        >
          {completed ? <CheckCircle2 size={15} /> : <Circle size={15} />}
          {completed ? 'Đã hoàn thành' : 'Đánh dấu xong'}
        </button>
      </div>

      <div style={{ marginTop: '0.75rem' }}>
        <MarkdownView content={exercise.promptMd} />
      </div>

      {Array.isArray(exercise.criteria) && exercise.criteria.length > 0 && (
        <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
          <strong>Tiêu chí tự kiểm tra:</strong>
          <ul style={{ margin: '0.25rem 0' }}>
            {exercise.criteria.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </div>
      )}

      <div className="no-print" style={{ marginTop: '0.75rem' }}>
        <label style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Bài làm / Lệnh / Code của bạn (lưu vào PostgreSQL):</label>
        <textarea
          className="code-input"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Nhập lệnh hoặc code lời giải của bạn tại đây..."
        />
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button type="button" className="btn btn-sm btn-primary" disabled={saving} onClick={() => handleSave(completed)}>
            <Save size={14} /> Lưu bài làm
          </button>
          {exercise.hint1 && (
            <button type="button" className="btn btn-sm" onClick={() => setShowHint1(!showHint1)}>
              <Lightbulb size={14} /> {showHint1 ? 'Ẩn Hint 1' : 'Xem Hint 1'}
            </button>
          )}
          {exercise.hint2 && (
            <button type="button" className="btn btn-sm" onClick={() => setShowHint2(!showHint2)}>
              <Lightbulb size={14} /> {showHint2 ? 'Ẩn Hint 2' : 'Xem Hint 2'}
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={() => setShowSolution(!showSolution)}>
            {showSolution ? <EyeOff size={14} /> : <Eye size={14} />}
            {showSolution ? 'Ẩn lời giải mẫu' : 'Xem lời giải mẫu'}
          </button>
          {savedMsg && <span style={{ color: 'var(--success)', fontSize: '0.85rem' }}>{savedMsg}</span>}
        </div>
      </div>

      {showHint1 && exercise.hint1 && (
        <div className="card" style={{ marginTop: '0.75rem', background: 'var(--surface-2)' }}>
          <strong>Hint 1:</strong> <MarkdownView content={exercise.hint1} />
        </div>
      )}
      {showHint2 && exercise.hint2 && (
        <div className="card" style={{ marginTop: '0.75rem', background: 'var(--surface-2)' }}>
          <strong>Hint 2:</strong> <MarkdownView content={exercise.hint2} />
        </div>
      )}
      {showSolution && (
        <div className="card" style={{ marginTop: '0.75rem', borderColor: 'var(--primary)' }}>
          <h4>Lời giải mẫu</h4>
          <MarkdownView content={exercise.solutionMd} />
          {exercise.explanationMd && (<><h5>Giải thích</h5><MarkdownView content={exercise.explanationMd} /></>)}
          {exercise.verifyMd && (<><h5>Cách kiểm tra (Verify)</h5><MarkdownView content={exercise.verifyMd} /></>)}
          {exercise.pitfallsMd && (<><h5>Lỗi thường gặp</h5><MarkdownView content={exercise.pitfallsMd} /></>)}
          {exercise.alternativeMd && (<><h5>Cách giải khác / Tối ưu</h5><MarkdownView content={exercise.alternativeMd} /></>)}
          {exercise.extensionMd && (<><h5>Thử thêm</h5><MarkdownView content={exercise.extensionMd} /></>)}
        </div>
      )}
    </div>
  );
}
