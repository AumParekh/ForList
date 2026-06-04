import { useMemo, useCallback } from 'react';
import { getLOKey, getEmptyMethodState, STUDY_METHODS } from '../data/frmData';
import LORow from './LORow';
import styles from './ChapterSection.module.css';

function loMatchesFilter(progress, chapterId, loIndex, filter) {
  if (filter === 'all') return true;
  const key = getLOKey(chapterId, loIndex);
  const state = progress[key] || getEmptyMethodState();
  const vals = Object.values(state);
  const anyTrue = vals.some(Boolean);
  const allTrue = vals.every(Boolean);
  if (filter === 'complete') return allTrue;
  if (filter === 'untouched') return !anyTrue;
  if (filter === 'in-progress') return anyTrue && !allTrue;
  return true;
}

export default function ChapterSection({
  chapter, subjectColor, progress, filter,
  expanded, onToggleChapter, onToggle,
}) {
  const visibleLOs = useMemo(() =>
    chapter.los
      .map((lo, i) => ({ lo, i }))
      .filter(({ i }) => loMatchesFilter(progress, chapter.id, i, filter)),
    [chapter, progress, filter]
  );

  const { pct, losDone } = useMemo(() => {
    let done = 0, totalChecked = 0;
    for (let i = 0; i < chapter.los.length; i++) {
      const key = getLOKey(chapter.id, i);
      const state = progress[key] || getEmptyMethodState();
      const vals = Object.values(state);
      totalChecked += vals.filter(Boolean).length;
      if (vals.every(Boolean)) done++;
    }
    const total = chapter.los.length * STUDY_METHODS.length;
    return { pct: total > 0 ? Math.round((totalChecked / total) * 100) : 0, losDone: done };
  }, [chapter, progress]);

  const markAll = useCallback((value) => {
    chapter.los.forEach((_, i) => {
      STUDY_METHODS.forEach(m => {
        const key = getLOKey(chapter.id, i);
        const state = progress[key] || getEmptyMethodState();
        if (state[m.id] !== value) {
          onToggle(chapter.id, i, m.id);
        }
      });
    });
  }, [chapter, progress, onToggle]);

  if (filter !== 'all' && visibleLOs.length === 0) return null;

  const allDone = losDone === chapter.los.length;

  return (
    <div className={styles.section}>
      <button
        className={styles.header}
        onClick={() => onToggleChapter(chapter.id)}
        aria-expanded={expanded}
      >
        <div className={styles.left}>
          <span className={styles.chapterId} style={{ color: subjectColor }}>{chapter.id}</span>
          <div className={styles.titleGroup}>
            <span className={styles.chapterName}>{chapter.name}</span>
            <span className={styles.source}>{chapter.source}</span>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.pillGroup}>
            <span
              className={styles.donePill}
              style={{
                background: allDone ? '#10b98120' : losDone > 0 ? '#f59e0b20' : 'transparent',
                color: allDone ? '#10b981' : losDone > 0 ? '#f59e0b' : '#4b5563',
                border: `1px solid ${allDone ? '#10b98140' : losDone > 0 ? '#f59e0b40' : '#2e3348'}`,
              }}
            >
              {losDone}/{chapter.los.length} LOs
            </span>
            <span className={styles.pctBadge} style={{ color: subjectColor }}>{pct}%</span>
          </div>

          <div className={styles.miniBar}>
            <div className={styles.miniTrack}>
              <div className={styles.miniFill} style={{ width: `${pct}%`, background: subjectColor }} />
            </div>
          </div>

          <svg
            className={`${styles.chevron} ${expanded ? styles.chevronOpen : ''}`}
            width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className={styles.body}>
          <div className={styles.actions}>
            <button className={styles.actionBtn} onClick={() => markAll(true)}>Mark all complete</button>
            <button className={styles.actionBtn} onClick={() => markAll(false)}>Clear chapter</button>
          </div>
          <div className={styles.loList}>
            {(filter === 'all' ? chapter.los.map((lo, i) => ({ lo, i })) : visibleLOs).map(({ lo, i }) => (
              <LORow
                key={i}
                lo={lo}
                loIndex={i}
                chapterId={chapter.id}
                subjectColor={subjectColor}
                progress={progress}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
