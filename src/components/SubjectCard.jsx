import { useMemo } from 'react';
import { getLOKey, getEmptyMethodState, STUDY_METHODS } from '../data/frmData';
import ChapterSection from './ChapterSection';
import styles from './SubjectCard.module.css';

export default function SubjectCard({
  subject, progress, filter, expanded,
  expandedChapters, onToggleSubject, onToggleChapter, onToggle,
}) {
  const { totalLOs, checkedCount, totalChecks } = useMemo(() => {
    let total = 0, checked = 0, checks = 0;
    for (const chapter of subject.chapters) {
      for (let i = 0; i < chapter.los.length; i++) {
        total++;
        const key = getLOKey(chapter.id, i);
        const state = progress[key] || getEmptyMethodState();
        const vals = Object.values(state);
        checks += vals.length;
        checked += vals.filter(Boolean).length;
      }
    }
    return { totalLOs: total, checkedCount: checked, totalChecks: checks };
  }, [subject, progress]);

  const losDone = useMemo(() => {
    let count = 0;
    for (const chapter of subject.chapters) {
      for (let i = 0; i < chapter.los.length; i++) {
        const key = getLOKey(chapter.id, i);
        const state = progress[key] || getEmptyMethodState();
        if (Object.values(state).every(Boolean)) count++;
      }
    }
    return count;
  }, [subject, progress]);

  const pct = totalChecks > 0 ? Math.round((checkedCount / totalChecks) * 100) : 0;

  const methodTotals = useMemo(() => {
    const counts = {};
    STUDY_METHODS.forEach(m => { counts[m.id] = 0; });
    for (const chapter of subject.chapters) {
      for (let i = 0; i < chapter.los.length; i++) {
        const key = getLOKey(chapter.id, i);
        const state = progress[key] || getEmptyMethodState();
        STUDY_METHODS.forEach(m => {
          if (state[m.id]) counts[m.id]++;
        });
      }
    }
    return counts;
  }, [subject, progress]);

  return (
    <div className={styles.card} style={{ '--subject-color': subject.color }}>
      <button
        className={styles.header}
        onClick={() => onToggleSubject(subject.id)}
        aria-expanded={expanded}
      >
        <div className={styles.colorBar} style={{ background: subject.color }} />

        <div className={styles.headerContent}>
          <div className={styles.titleRow}>
            <span className={styles.subjectId} style={{ color: subject.color }}>{subject.id}</span>
            <span className={styles.subjectName}>{subject.name}</span>
            <span className={styles.weight}>{subject.weight}%</span>
          </div>

          <div className={styles.metaRow}>
            <span className={styles.meta}>{subject.chapters.length} chapters · {totalLOs} LOs · {losDone}/{totalLOs} fully done</span>
            <div className={styles.methodMini}>
              {STUDY_METHODS.map(m => (
                <span
                  key={m.id}
                  className={styles.methodPill}
                  style={{
                    background: methodTotals[m.id] > 0 ? m.color + '25' : 'transparent',
                    color: methodTotals[m.id] > 0 ? m.color : '#4b5563',
                    border: `1px solid ${methodTotals[m.id] > 0 ? m.color + '50' : '#2e3348'}`,
                  }}
                  title={`${m.label}: ${methodTotals[m.id]}/${totalLOs}`}
                >
                  {m.short} {methodTotals[m.id]}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.progressRow}>
            <div className={styles.track}>
              <div
                className={styles.fill}
                style={{ width: `${pct}%`, background: subject.color }}
              />
            </div>
            <span className={styles.pct} style={{ color: subject.color }}>{pct}%</span>
          </div>
        </div>

        <svg
          className={`${styles.chevron} ${expanded ? styles.chevronOpen : ''}`}
          width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {expanded && (
        <div className={styles.chapters}>
          {subject.chapters.map(chapter => (
            <ChapterSection
              key={chapter.id}
              chapter={chapter}
              subjectColor={subject.color}
              progress={progress}
              filter={filter}
              expanded={!!expandedChapters[chapter.id]}
              onToggleChapter={onToggleChapter}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
