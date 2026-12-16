import React, { useMemo, useState } from 'react';
import { api } from '../api';
import MarkdownView from './MarkdownView';
import { Shuffle, RotateCcw, Send } from 'lucide-react';

export default function QuizPanel({ questions, scopeType, scopeId, examSessionId = null, onSubmitted }) {
  const [shuffled, setShuffled] = useState(false);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [startedAt] = useState(() => Date.now());

  const list = useMemo(() => {
    if (!shuffled) return questions;
    return [...questions].sort(() => Math.random() - 0.5);
  }, [questions, shuffled]);

  const setAnswer = (qId, val) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const toggleMulti = (qId, idx) => {
    const cur = Array.isArray(answers[qId]) ? answers[qId] : [];
    const next = cur.includes(idx) ? cur.filter((x) => x !== idx) : [...cur, idx];
    setAnswer(qId, next);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const durationSeconds = Math.round((Date.now() - startedAt) / 1000);
      const res = await api.submitQuiz({
        scopeType,
        scopeId: String(scopeId),
        examSessionId,
        durationSeconds,
        answers,
      });
      setResult(res);
      if (onSubmitted) onSubmitted(res);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setResult(null);
  };

  const resultMap = useMemo(() => {
    const m = {};
    if (result?.results) {
      for (const r of result.results) m[r.questionId] = r;
    }
    return m;
  }, [result]);

  return (
    <div>
      <div className="no-print" style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-sm" onClick={() => setShuffled(!shuffled)}>
          <Shuffle size={14} /> {shuffled ? 'Thứ tự gốc' : 'Xáo trộn câu hỏi'}
        </button>
        <button type="button" className="btn btn-sm" onClick={handleRetry}>
          <RotateCcw size={14} /> Làm lại
        </button>
      </div>

      {result && (
        <div className="card" style={{ borderColor: 'var(--primary)' }}>
          <strong>Kết quả: {result.correctCount}/{result.totalQuestions} câu đúng ({result.scorePercent}%)</strong>
        </div>
      )}

      {list.map((q, idx) => {
        const resItem = resultMap[q.id];
        const p = q.payload || {};
        return (
          <div key={q.id} className="card" style={resItem ? { borderColor: resItem.isCorrect ? 'var(--success)' : 'var(--danger)' } : undefined}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <span className="badge">Câu {idx + 1}</span>
              <span className="badge">{q.type}</span>
              <span className="badge">{q.level}</span>
            </div>
            <MarkdownView content={q.questionMd} />

            {q.type === 'single' && Array.isArray(p.options) && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.5rem' }}>
                {p.options.map((opt, i) => (
                  <label key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer' }}>
                    <input type="radio" name={`q-${q.id}`} checked={answers[q.id] === i} onChange={() => setAnswer(q.id, i)} />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {q.type === 'multi' && Array.isArray(p.options) && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.5rem' }}>
                {p.options.map((opt, i) => (
                  <label key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={Array.isArray(answers[q.id]) && answers[q.id].includes(i)}
                      onChange={() => toggleMulti(q.id, i)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {q.type === 'truefalse' && (
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <label><input type="radio" name={`q-${q.id}`} checked={answers[q.id] === true} onChange={() => setAnswer(q.id, true)} /> Đúng</label>
                <label><input type="radio" name={`q-${q.id}`} checked={answers[q.id] === false} onChange={() => setAnswer(q.id, false)} /> Sai</label>
              </div>
            )}

            {q.type === 'fill' && (
              <input
                type="text"
                value={answers[q.id] || ''}
                onChange={(e) => setAnswer(q.id, e.target.value)}
                placeholder="Nhập đáp án..."
                style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem', borderRadius: '6px', border: '1px solid var(--border)' }}
              />
            )}

            {q.type === 'order' && Array.isArray(p.items) && (
              <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                <div style={{ color: 'var(--muted)', marginBottom: '0.3rem' }}>Nhập thứ tự các mục cách nhau bởi dấu phẩy (ví dụ: {p.items.join(', ')}):</div>
                <input
                  type="text"
                  value={Array.isArray(answers[q.id]) ? answers[q.id].join(', ') : ''}
                  onChange={(e) => setAnswer(q.id, e.target.value.split(',').map((s) => s.trim()).filter(Boolean))}
                  placeholder={p.items.join(', ')}
                  style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid var(--border)' }}
                />
              </div>
            )}

            {q.type === 'match' && p.pairs && (
              <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {Object.keys(p.pairs).map((leftKey) => (
                  <div key={leftKey} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <strong style={{ minWidth: '140px' }}>{leftKey}</strong>
                    <span>→</span>
                    <select
                      value={(answers[q.id] && answers[q.id][leftKey]) || ''}
                      onChange={(e) => setAnswer(q.id, { ...(answers[q.id] || {}), [leftKey]: e.target.value })}
                    >
                      <option value="">-- Chọn --</option>
                      {Object.values(p.pairs).map((v) => <option key={v} value={v}>{v}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            )}

            {resItem && (
              <div style={{ marginTop: '0.75rem', padding: '0.6rem', background: 'var(--surface-2)', borderRadius: '6px' }}>
                <strong>{resItem.isCorrect ? 'Chính xác!' : 'Chưa đúng.'}</strong>
                <MarkdownView content={resItem.explanationMd} />
              </div>
            )}
          </div>
        );
      })}

      <button type="button" className="btn btn-primary no-print" disabled={submitting || Object.keys(answers).length === 0} onClick={handleSubmit}>
        <Send size={15} /> {submitting ? 'Đang chấm...' : 'Nộp bài & Chấm điểm'}
      </button>
    </div>
  );
}
