import { memo, useState, useCallback } from 'react';
import { getLOKey, getEmptyMethodState, STUDY_METHODS } from '../data/frmData';
import s from './LORow.module.css';

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for non-secure contexts / older browsers
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      return true;
    } catch {
      return false;
    }
  }
}

function highlight(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className={s.mark}>{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

const LORow = memo(function LORow({ lo, loIndex, chapterId, chapterName, subjectColor, progress, onToggle, highlight: q }) {
  const key = getLOKey(chapterId, loIndex);
  const state = progress[key] || getEmptyMethodState();
  const checkedCount = Object.values(state).filter(Boolean).length;
  const allDone = checkedCount === STUDY_METHODS.length;
  const anyDone = checkedCount > 0;
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    const text = chapterName ? `${chapterName} — ${lo}` : lo;
    const ok = await copyText(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    }
  }, [chapterName, lo]);

  return (
    <div className={`${s.row} ${allDone ? s.done : anyDone ? s.partial : ''}`}>
      <div className={s.loText}>
        <span
          className={s.num}
          style={{ color: allDone ? '#34d399' : anyDone ? subjectColor : 'var(--text-dim)' }}
        >
          {loIndex + 1}
        </span>
        <span className={s.text}>
          {q ? highlight(lo, q) : lo}
        </span>
        <button
          className={`${s.copyBtn} ${copied ? s.copied : ''}`}
          onClick={handleCopy}
          title={copied ? 'Copied!' : 'Copy chapter + objective'}
          aria-label="Copy learning objective with chapter name"
        >
          {copied ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          )}
        </button>
      </div>

      <div className={s.methods}>
        {STUDY_METHODS.map(m => {
          const on = state[m.id];
          return (
            <button
              key={m.id}
              className={`${s.btn} ${on ? s.on : ''}`}
              style={on ? { '--mc': m.color } : {}}
              onClick={() => onToggle(chapterId, loIndex, m.id)}
              title={on ? `${m.label} ✓` : m.label}
              aria-label={`${on ? 'Unmark' : 'Mark'} ${m.label}`}
            >
              {on && (
                <svg className={s.check} width="8" height="8" viewBox="0 0 10 10" fill="none">
                  <polyline points="1.5 5 4 7.5 8.5 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
              <span>{m.short}</span>
            </button>
          );
        })}
      </div>

      {allDone && <div className={s.doneStripe} style={{ background: '#34d399' }} />}
    </div>
  );
});

export default LORow;
