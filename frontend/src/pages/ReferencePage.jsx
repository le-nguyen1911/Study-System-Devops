import React, { useEffect, useState } from 'react';
import { api } from '../api';
import MarkdownView from '../components/MarkdownView';

export default function ReferencePage({ mode }) {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    if (mode === 'cheatsheet') api.getCheatsheet().then(setItems);
    else if (mode === 'glossary') api.getGlossary().then(setItems);
    else api.getInterviews().then(setItems);
  }, [mode]);

  const filtered = items.filter((item) => {
    if (!filter.trim()) return true;
    const text = JSON.stringify(item).toLowerCase();
    return text.includes(filter.toLowerCase());
  });

  const titles = {
    cheatsheet: 'Cheat Sheet Tổng hợp Lệnh DevOps',
    glossary: 'Thuật ngữ DevOps (Glossary)',
    interviews: 'Ngân hàng Câu hỏi Phỏng vấn DevOps',
  };

  return (
    <div className="card">
      <h2>{titles[mode]}</h2>
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Lọc nhanh..."
        style={{ width: '100%', padding: '0.5rem 0.75rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid var(--border)' }}
      />

      {mode === 'cheatsheet' && filtered.map((c) => (
        <div key={c.id} className="card" style={{ background: 'var(--surface-2)' }}>
          <span className="badge">{c.tool}</span>
          <pre style={{ background: 'var(--code-bg)', color: 'var(--code-fg)', padding: '0.6rem', borderRadius: '6px' }}><code>{c.command}</code></pre>
          <MarkdownView content={c.descriptionMd} />
          {c.exampleMd && <MarkdownView content={c.exampleMd} />}
        </div>
      ))}

      {mode === 'glossary' && filtered.map((g) => (
        <div key={g.id} className="card" style={{ background: 'var(--surface-2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>{g.term}</strong>
            <span className="badge">{g.category}</span>
          </div>
          <MarkdownView content={g.definitionMd} />
        </div>
      ))}

      {mode === 'interviews' && filtered.map((iq) => (
        <div key={iq.id} className="card" style={{ background: 'var(--surface-2)' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <span className="badge">Ngày {iq.dayNumber}</span>
            <span className="badge">{iq.difficulty}</span>
          </div>
          <strong>{iq.questionMd}</strong>
          <MarkdownView content={iq.answerMd} />
        </div>
      ))}
    </div>
  );
}
