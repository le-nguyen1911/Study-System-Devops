const API_BASE = `${(import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')}/api`;

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  getRoadmap: () => request('/roadmap'),
  getDay: (dayNumber) => request(`/days/${dayNumber}`),
  completeDay: (dayNumber, completed, notesMd = null) =>
    request(`/days/${dayNumber}/complete`, { method: 'POST', body: JSON.stringify({ completed, notesMd }) }),
  saveExerciseProgress: (id, completed, userAnswerMd) =>
    request(`/exercises/${id}/progress`, { method: 'POST', body: JSON.stringify({ completed, userAnswerMd }) }),
  submitQuiz: (payload) =>
    request('/quiz/submit', { method: 'POST', body: JSON.stringify(payload) }),
  getQuizAttempts: (scopeType, scopeId) =>
    request(`/quiz/attempts?scopeType=${encodeURIComponent(scopeType)}&scopeId=${encodeURIComponent(scopeId)}`),
  startExam: (scopeType, scopeId, limit = 30, durationSeconds = 1800) =>
    request('/exams/start', { method: 'POST', body: JSON.stringify({ scopeType, scopeId, limit, durationSeconds }) }),
  getDueFlashcards: (dayNumber) =>
    request(dayNumber ? `/flashcards/due?dayNumber=${dayNumber}` : '/flashcards/due'),
  reviewFlashcard: (id, remembered) =>
    request(`/flashcards/${id}/review`, { method: 'POST', body: JSON.stringify({ remembered }) }),
  search: (q) => request(`/search?q=${encodeURIComponent(q)}`),
  getDashboard: () => request('/dashboard'),
  getCheatsheet: (tool) => request(tool ? `/cheatsheet?tool=${encodeURIComponent(tool)}` : '/cheatsheet'),
  getGlossary: (category) => request(category ? `/glossary?category=${encodeURIComponent(category)}` : '/glossary'),
  getInterviews: (dayNumber) => request(dayNumber ? `/interviews?dayNumber=${dayNumber}` : '/interviews'),
  exportProgress: () => request('/progress/export'),
  importProgress: (data) => request('/progress/import', { method: 'POST', body: JSON.stringify(data) }),
};
