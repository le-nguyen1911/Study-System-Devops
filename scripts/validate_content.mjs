import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DAY_TYPES = new Set(['learn', 'review', 'project', 'capstone', 'exam']);
const EXERCISE_LEVELS = new Set(['basic', 'medium', 'advanced', 'debug', 'scenario', 'project', 'weekly']);
const QUIZ_TYPES = new Set(['single', 'multi', 'truefalse', 'fill', 'order', 'match']);
const QUIZ_LEVELS = new Set(['remember', 'understand', 'apply', 'analyze']);
const BANNED_SOL_PHRASES = ['tương tự bài trước', 'như trên', 'làm tương tự'];

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const daysDir = path.resolve(scriptDir, '../content/days');
const files = fs.readdirSync(daysDir)
  .filter(f => /^day-\d+\.json$/.test(f))
  .sort();

let totalErrors = 0;

for (const file of files) {
  const fullPath = path.join(daysDir, file);
  const errors = [];
  let data;
  try {
    data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (e) {
    console.error(`[FAIL] ${file}: Invalid JSON - ${e.message}`);
    totalErrors++;
    continue;
  }

  if (!DAY_TYPES.has(data.type)) {
    errors.push(`day.type="${data.type}" not in [${[...DAY_TYPES].join(', ')}]`);
  }
  for (const field of ['theoryMd', 'walkthroughMd', 'summaryMd', 'nextDayNoteMd']) {
    if (!data[field] || !String(data[field]).trim()) {
      errors.push(`missing or empty "${field}"`);
    }
  }

  // Lab check
  if (!data.lab || !data.lab.title || !data.lab.objectiveMd || !data.lab.solutionMd) {
    errors.push('lab missing title, objectiveMd, or solutionMd');
  }

  // Exercises check
  const exs = Array.isArray(data.exercises) ? data.exercises : [];
  const minEx = data.type === 'review' ? 8 : 12;
  if (exs.length < minEx) {
    errors.push(`exercises count=${exs.length} < ${minEx}`);
  }
  exs.forEach((ex, i) => {
    const idx = i + 1;
    if (!EXERCISE_LEVELS.has(ex.level)) {
      errors.push(`exercise[${idx}] (${ex.title}): invalid level="${ex.level}"`);
    }
    if (!ex.solutionMd || ex.solutionMd.trim().length < 20) {
      errors.push(`exercise[${idx}] (${ex.title}): missing/short solutionMd`);
    } else {
      const solLower = ex.solutionMd.toLowerCase();
      for (const b of BANNED_SOL_PHRASES) {
        if (solLower.includes(b)) {
          errors.push(`exercise[${idx}] (${ex.title}): solutionMd contains banned phrase "${b}"`);
        }
      }
    }
    if (!Array.isArray(ex.criteria)) {
      errors.push(`exercise[${idx}] (${ex.title}): criteria must be an array`);
    }
  });

  // Quiz check
  const quizzes = Array.isArray(data.quizQuestions) ? data.quizQuestions : [];
  const minQuiz = data.type === 'review' ? 18 : 15;
  if (quizzes.length < minQuiz) {
    errors.push(`quizQuestions count=${quizzes.length} < ${minQuiz}`);
  }
  quizzes.forEach((q, i) => {
    const idx = i + 1;
    if (!QUIZ_TYPES.has(q.type)) {
      errors.push(`quiz[${idx}]: invalid type="${q.type}"`);
    }
    if (!QUIZ_LEVELS.has(q.level)) {
      errors.push(`quiz[${idx}]: invalid level="${q.level}"`);
    }
    const p = q.payload;
    if (!p || typeof p !== 'object') {
      errors.push(`quiz[${idx}]: missing payload object`);
    } else if (q.type === 'single' && (!Array.isArray(p.options) || typeof p.correctIndex !== 'number' || p.correctIndex < 0)) {
      errors.push(`quiz[${idx}]: single payload invalid`);
    } else if (q.type === 'multi' && (!Array.isArray(p.options) || !Array.isArray(p.correctIndices) || p.correctIndices.length === 0)) {
      errors.push(`quiz[${idx}]: multi payload invalid`);
    } else if (q.type === 'truefalse' && typeof p.answer !== 'boolean') {
      errors.push(`quiz[${idx}]: truefalse payload.answer must be boolean`);
    } else if (q.type === 'fill' && (!Array.isArray(p.acceptedAnswers) || p.acceptedAnswers.length === 0)) {
      errors.push(`quiz[${idx}]: fill payload.acceptedAnswers invalid`);
    } else if (q.type === 'order' && (!Array.isArray(p.items) || !Array.isArray(p.correctOrder))) {
      errors.push(`quiz[${idx}]: order payload invalid`);
    } else if (q.type === 'match' && (!p.pairs || typeof p.pairs !== 'object' || Object.keys(p.pairs).length === 0)) {
      errors.push(`quiz[${idx}]: match payload.pairs invalid`);
    }
  });

  // Resources check
  (data.resources || []).forEach((r, i) => {
    if (!r.title || !r.sourcePath) {
      errors.push(`resource[${i + 1}]: missing title or sourcePath`);
    }
  });

  if (errors.length > 0) {
    totalErrors += errors.length;
    console.error(`[FAIL] ${file}:`);
    errors.forEach(e => console.error(`   - ${e}`));
  }
}

console.log(`Validated ${files.length} day files. Total errors: ${totalErrors}`);
if (totalErrors > 0) process.exit(1);
