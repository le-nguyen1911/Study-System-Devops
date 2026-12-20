import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api';
import MarkdownView, { extractHeadings } from '../components/MarkdownView';
import ExerciseCard from '../components/ExerciseCard';
import QuizPanel from '../components/QuizPanel';
import { CheckCircle2, Circle, Printer, Eye, EyeOff, ArrowLeft, ArrowRight, List, ChevronDown, ChevronRight } from 'lucide-react';

export default function DayPage({ onProgressChange, onDayRendered }) {
  const { dayNumber } = useParams();
  const [day, setDay] = useState(null);
  const [error, setError] = useState('');
  const [showLabSolution, setShowLabSolution] = useState(false);
  const [openAnswers, setOpenAnswers] = useState({});
  const [tocOpen, setTocOpen] = useState(() =>
    typeof window !== 'undefined' ? !window.matchMedia('(max-width: 768px)').matches : true
  );

  const loadDay = () => {
    setError('');
    setShowLabSolution(false);
    api.getDay(dayNumber)
      .then(setDay)
      .catch((e) => setError(e.message));
  };

  useEffect(() => { loadDay(); }, [dayNumber]);

  useEffect(() => {
    if (day && Number(day.dayNumber) === Number(dayNumber) && onDayRendered) {
      onDayRendered(Number(day.dayNumber));
    }
  }, [day, dayNumber, onDayRendered]);

  const toggleComplete = async () => {
    const next = !day.completed;
    await api.completeDay(day.dayNumber, next);
    setDay({ ...day, completed: next });
    if (onProgressChange) onProgressChange();
  };

  if (error) return <div className="card" style={{ color: 'var(--danger)' }}>Lỗi: {error}</div>;
  if (!day) return <div className="card">Đang tải Ngày {dayNumber}...</div>;

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
              {day.moduleCode && <span className="badge">{day.moduleCode}: {day.moduleTitle}</span>}
              <span className="badge">Tuần {day.week}</span>
              <span className="badge">{day.durationMinutes} phút</span>
              <span className="badge">{day.type}</span>
            </div>
            <h1 style={{ margin: 0 }}>Ngày {day.dayNumber}: {day.title}</h1>
          </div>
          <div className="no-print" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-sm" onClick={() => window.print()}>
              <Printer size={15} /> In / PDF
            </button>
            <button type="button" className={`btn btn-sm ${day.completed ? 'btn-success' : 'btn-primary'}`} onClick={toggleComplete}>
              {day.completed ? <CheckCircle2 size={15} /> : <Circle size={15} />}
              {day.completed ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}
            </button>
          </div>
        </div>
      </div>

      {day.costWarningMd && (
        <div className="cost-warning">
          <strong>Cảnh báo chi phí Cloud Lab:</strong>
          <MarkdownView content={day.costWarningMd} />
        </div>
      )}

      {/* 1. Mục tiêu hôm nay */}
      <div className="card">
        <h2>1. Mục tiêu hôm nay</h2>
        {Array.isArray(day.objectives) && day.objectives.length > 0 && (
          <ul>{day.objectives.map((o, i) => <li key={i}>{o}</li>)}</ul>
        )}
        {Array.isArray(day.prerequisites) && day.prerequisites.length > 0 && (
          <p><strong>Kiến thức cần có trước:</strong> {day.prerequisites.join(', ')}</p>
        )}
      </div>

      {/* 2. Lý thuyết chi tiết */}
      <div className="card">
        <h2>2. Lý thuyết chi tiết</h2>
        {(() => {
          const headings = extractHeadings(day.theoryMd);
          if (headings.length < 2) return null;
          return (
            <nav className="day-toc no-print" aria-label="Mục lục bài học">
              <button
                type="button"
                className="day-toc-toggle"
                aria-expanded={tocOpen}
                onClick={() => setTocOpen((v) => !v)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <List size={15} /> Mục lục bài học ({headings.length} mục)
                </span>
                {tocOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
              </button>
              {tocOpen && (
                <ul className="day-toc-list">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? 'toc-sub' : ''}>
                      <a
                        href={`#${h.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </nav>
          );
        })()}
        <MarkdownView content={day.theoryMd} />
      </div>

      {/* 3. Demo từng bước */}
      {day.walkthroughMd && (
        <div className="card">
          <h2>3. Demo từng bước (Walkthrough)</h2>
          <MarkdownView content={day.walkthroughMd} />
        </div>
      )}

      {/* 4. Lab chính */}
      {day.lab && (
        <div className="card">
          <h2>4. Lab chính: {day.lab.title}</h2>
          <h4>Mục tiêu</h4>
          <MarkdownView content={day.lab.objectiveMd} />
          <h4>Yêu cầu thực hiện</h4>
          <MarkdownView content={day.lab.requirementsMd} />
          <h4>Kiểm tra kết quả</h4>
          <MarkdownView content={day.lab.verifyMd} />
          <div className="no-print" style={{ marginTop: '0.75rem' }}>
            <button type="button" className="btn btn-sm" onClick={() => setShowLabSolution(!showLabSolution)}>
              {showLabSolution ? <EyeOff size={14} /> : <Eye size={14} />}
              {showLabSolution ? 'Ẩn lời giải Lab' : 'Xem lời giải Lab đầy đủ'}
            </button>
          </div>
          {showLabSolution && (
            <div style={{ marginTop: '0.75rem', padding: '0.75rem', background: 'var(--surface-2)', borderRadius: '8px' }}>
              <MarkdownView content={day.lab.solutionMd} />
            </div>
          )}
        </div>
      )}

      {/* 5. Bài tập luyện tập */}
      <div className="card">
        <h2>5. Bài tập luyện tập ({(day.exercises || []).length} bài)</h2>
        {(day.exercises || []).map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} onUpdated={onProgressChange} />
        ))}
      </div>

      {/* 6. Mindset & Tư duy DevOps */}
      {(day.mindsetItems || []).length > 0 && (
        <div className="card">
          <h2>6. Mindset & Tư duy DevOps</h2>
          {day.mindsetItems.map((m) => (
            <div key={m.id} className="card" style={{ background: 'var(--surface-2)' }}>
              <span className="badge">{m.category}</span>
              <MarkdownView content={m.questionMd} />
              {m.reflectionMd && <p style={{ fontStyle: 'italic', color: 'var(--muted)' }}>{m.reflectionMd}</p>}
              {m.suggestedAnswerMd && (
                <>
                  <button
                    type="button"
                    className="btn btn-sm no-print"
                    onClick={() => setOpenAnswers((p) => ({ ...p, [`m-${m.id}`]: !p[`m-${m.id}`] }))}
                  >
                    {openAnswers[`m-${m.id}`] ? 'Ẩn gợi ý trả lời' : 'Xem gợi ý trả lời'}
                  </button>
                  {openAnswers[`m-${m.id}`] && (
                    <div style={{ marginTop: '0.5rem' }}><MarkdownView content={m.suggestedAnswerMd} /></div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 7. Trắc nghiệm */}
      {(day.quizQuestions || []).length > 0 && (
        <div className="card">
          <h2>7. Trắc nghiệm ({day.quizQuestions.length} câu)</h2>
          <QuizPanel questions={day.quizQuestions} scopeType="day" scopeId={day.dayNumber} onSubmitted={onProgressChange} />
        </div>
      )}

      {/* 8. Tóm tắt cuối ngày */}
      <div className="card">
        <h2>8. Tóm tắt cuối ngày, Flashcards & Phỏng vấn</h2>
        <MarkdownView content={day.summaryMd} />

        {(day.flashcards || []).length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <h3>Flashcards hôm nay ({day.flashcards.length} thẻ)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.75rem' }}>
              {day.flashcards.map((fc) => (
                <div key={fc.id} className="card" style={{ marginBottom: 0, background: 'var(--surface-2)' }}>
                  <strong>{fc.frontMd}</strong>
                  <hr style={{ borderColor: 'var(--border)' }} />
                  <MarkdownView content={fc.backMd} />
                </div>
              ))}
            </div>
          </div>
        )}

        {(day.interviewQuestions || []).length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <h3>Câu hỏi phỏng vấn thường gặp</h3>
            {day.interviewQuestions.map((iq) => (
              <div key={iq.id} className="card" style={{ background: 'var(--surface-2)' }}>
                <strong>{iq.questionMd}</strong>
                <button
                  type="button"
                  className="btn btn-sm no-print"
                  style={{ marginTop: '0.5rem', display: 'block' }}
                  onClick={() => setOpenAnswers((p) => ({ ...p, [`iq-${iq.id}`]: !p[`iq-${iq.id}`] }))}
                >
                  {openAnswers[`iq-${iq.id}`] ? 'Ẩn đáp án mẫu' : 'Xem đáp án mẫu'}
                </button>
                {openAnswers[`iq-${iq.id}`] && (
                  <div style={{ marginTop: '0.5rem' }}><MarkdownView content={iq.answerMd} /></div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 9. Chuẩn bị cho ngày mai & Tài nguyên */}
      <div className="card">
        <h2>9. Chuẩn bị cho ngày mai & Tài nguyên gốc</h2>
        <MarkdownView content={day.nextDayNoteMd} />
        {(day.resources || []).length > 0 && (
          <ul>
            {day.resources.map((r) => (
              <li key={r.id}>
                <strong>{r.title}</strong> — <code>{r.sourcePath}</code> ({r.resourceType})
                {r.note && ` — ${r.note}`}
              </li>
            ))}
          </ul>
        )}
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
          {day.dayNumber > 1 ? <Link to={`/day/${day.dayNumber - 1}`} className="btn btn-sm"><ArrowLeft size={14} /> Ngày {day.dayNumber - 1}</Link> : <span />}
          {day.dayNumber < 70 && <Link to={`/day/${day.dayNumber + 1}`} className="btn btn-sm btn-primary">Ngày {day.dayNumber + 1} <ArrowRight size={14} /></Link>}
        </div>
      </div>
    </div>
  );
}
