import { memo } from 'react';
import { getLOKey, getEmptyMethodState, STUDY_METHODS } from '../data/frmData';
import styles from './LORow.module.css';

const LORow = memo(function LORow({ lo, loIndex, chapterId, subjectColor, progress, onToggle }) {
  const key = getLOKey(chapterId, loIndex);
  const state = progress[key] || getEmptyMethodState();
  const checkedCount = Object.values(state).filter(Boolean).length;
  const total = STUDY_METHODS.length;
  const allDone = checkedCount === total;
  const anyDone = checkedCount > 0;

  return (
    <div
      className={`${styles.row} ${allDone ? styles.rowDone : anyDone ? styles.rowPartial : ''}`}
    >
      <div className={styles.loText}>
        <span
          className={styles.loNum}
          style={{ color: allDone ? '#10b981' : anyDone ? subjectColor : '#4b5563' }}
        >
          {loIndex + 1}
        </span>
        <span className={styles.loContent}>{lo}</span>
      </div>

      <div className={styles.methods}>
        {STUDY_METHODS.map(method => {
          const checked = state[method.id];
          return (
            <button
              key={method.id}
              className={`${styles.methodBtn} ${checked ? styles.methodChecked : ''}`}
              style={checked ? {
                background: method.color + '22',
                color: method.color,
                borderColor: method.color + '70',
              } : {}}
              onClick={() => onToggle(chapterId, loIndex, method.id)}
              title={method.label}
              aria-label={`${checked ? 'Unmark' : 'Mark'} ${method.label}`}
            >
              {checked && (
                <svg width="9" height="9" viewBox="0 0 12 12" fill="none" className={styles.check}>
                  <polyline points="2 6 5 9 10 3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
              {method.short}
            </button>
          );
        })}
      </div>
    </div>
  );
});

export default LORow;
