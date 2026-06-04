import { memo } from 'react';
import { getLOKey, getEmptyMethodState, STUDY_METHODS } from '../data/frmData';
import s from './LORow.module.css';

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

const LORow = memo(function LORow({ lo, loIndex, chapterId, subjectColor, progress, onToggle, highlight: q }) {
  const key = getLOKey(chapterId, loIndex);
  const state = progress[key] || getEmptyMethodState();
  const checkedCount = Object.values(state).filter(Boolean).length;
  const allDone = checkedCount === STUDY_METHODS.length;
  const anyDone = checkedCount > 0;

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
