import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api';
import QuizPanel from '../components/QuizPanel';

export default function ExamPage({ onProgressChange }) {
  const { scopeType, scopeId } = useParams();
  const [session, setSession] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [error, setError] = useState('');

  const start = async () => {
    setError('');
    try {
      const limit = scopeType === 'final' ? 50 : 25;
      const duration = scopeType === 'final' ? 3600 : 1800;
      const data = await api.startExam(scopeType, scopeId, limit, duration);
      setSession(data);
      setSecondsLeft(data.durationLimitSeconds);
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    if (!session || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [session, secondsLeft]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h2>{scopeType === 'final' ? 'Thi Cuối Khóa (Bấm giờ)' : `Kiểm tra tổng hợp ${scopeId}`}</h2>
        {session && (
          <span className="badge" style={{ fontSize: '1rem', color: secondsLeft < 60 ? 'var(--danger)' : 'var(--primary)' }}>
            Thời gian còn lại: {mins}:{secs}
          </span>
        )}
      </div>

      {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}

      {!session ? (
        <div>
          <p>Đề thi được lấy ngẫu nhiên từ ngân hàng câu hỏi và kiểm tra thời gian nộp bài trên server.</p>
          <button type="button" className="btn btn-primary" onClick={start}>Bắt đầu làm bài</button>
        </div>
      ) : (
        <QuizPanel
          questions={session.questions}
          scopeType={scopeType}
          scopeId={scopeId}
          examSessionId={session.examSessionId}
          onSubmitted={onProgressChange}
        />
      )}
    </div>
  );
}
