import React, { useEffect, useState } from 'react';
import { api } from '../api';
import MarkdownView from '../components/MarkdownView';

export default function FlashcardsPage() {
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const load = () => {
    api.getDueFlashcards().then((data) => {
      setCards(data);
      setIndex(0);
      setFlipped(false);
    });
  };

  useEffect(() => { load(); }, []);

  if (cards.length === 0) {
    return (
      <div className="card">
        <h2>Flashcards Spaced Repetition (Leitner)</h2>
        <p>Tuyệt vời! Bạn đã ôn hết các flashcard đến hạn hôm nay.</p>
      </div>
    );
  }

  const card = cards[index];

  const handleReview = async (remembered) => {
    await api.reviewFlashcard(card.id, remembered);
    const next = cards.filter((_, i) => i !== index);
    setCards(next);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Ôn tập Flashcards ({cards.length} thẻ đến hạn)</h2>
        <span className="badge">Ngày {card.dayNumber} · Box {card.boxNumber}/5</span>
      </div>

      <div
        onClick={() => setFlipped(!flipped)}
        style={{
          minHeight: '220px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          background: 'var(--surface-2)',
          borderRadius: '10px',
          padding: '2rem',
          cursor: 'pointer',
          margin: '1rem 0',
          border: '1px solid var(--border)',
        }}
      >
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>
          {flipped ? 'MẶT SAU (bấm để lật)' : 'MẶT TRƯỚC (bấm để xem đáp án)'}
        </div>
        {flipped ? <MarkdownView content={card.backMd} /> : <h3>{card.frontMd}</h3>}
      </div>

      {flipped && (
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
          <button type="button" className="btn" onClick={() => handleReview(false)}>Chưa nhớ (về Box 1)</button>
          <button type="button" className="btn btn-success" onClick={() => handleReview(true)}>Đã nhớ (lên Box {Math.min(5, card.boxNumber + 1)})</button>
        </div>
      )}
    </div>
  );
}
