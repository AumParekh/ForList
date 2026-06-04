import { useState, useCallback, useMemo } from 'react';
import { SUBJECTS, STUDY_METHODS, getLOKey, getEmptyMethodState, computeStats } from './data/frmData';
import SubjectCard from './components/SubjectCard';
import styles from './App.module.css';

const STORAGE_KEY = 'frm-tracker-v1';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [expandedSubjects, setExpandedSubjects] = useState({});
  const [expandedChapters, setExpandedChapters] = useState({});
  const [filter, setFilter] = useState('all');
  const [showReset, setShowReset] = useState(false);

  const toggle = useCallback((chapterId, loIndex, methodId) => {
    setProgress(prev => {
      const key = getLOKey(chapterId, loIndex);
      const current = prev[key] || getEmptyMethodState();
      const next = { ...prev, [key]: { ...current, [methodId]: !current[methodId] } };
      saveProgress(next);
      return next;
    });
  }, []);

  const toggleSubject = useCallback((id) => {
    setExpandedSubjects(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const toggleChapter = useCallback((id) => {
    setExpandedChapters(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleReset = () => {
    setProgress({});
    saveProgress({});
    setShowReset(false);
  };

  const stats = useMemo(() => computeStats(SUBJECTS, progress), [progress]);
  const overallPct = stats.totalChecks > 0
    ? Math.round((stats.checkedCount / stats.totalChecks) * 100)
    : 0;

  const losDoneFully = useMemo(() => {
    let count = 0;
    for (const subject of SUBJECTS) {
      for (const chapter of subject.chapters) {
        for (let i = 0; i < chapter.los.length; i++) {
          const key = getLOKey(chapter.id, i);
          const state = progress[key] || getEmptyMethodState();
          if (Object.values(state).every(Boolean)) count++;
        }
      }
    }
    return count;
  }, [progress]);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerTitle}>
            <h1>FRM Part 2 — 2026</h1>
            <p className={styles.subtitle}>Exam Preparation Tracker</p>
          </div>

          <div className={styles.statsRow}>
            <div className={styles.statBox}>
              <span className={styles.statNum}>{stats.totalLOs}</span>
              <span className={styles.statLabel}>Total LOs</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statNum} style={{ color: '#10b981' }}>{losDoneFully}</span>
              <span className={styles.statLabel}>Fully Done</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statNum} style={{ color: '#f59e0b' }}>{overallPct}%</span>
              <span className={styles.statLabel}>Overall Progress</span>
            </div>
          </div>

          <div className={styles.headerProgress}>
            <div className={styles.progressTrack}>
              <div
                className={styles.progressFill}
                style={{ width: `${overallPct}%`, background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)' }}
              />
            </div>
          </div>

          <div className={styles.methodLegend}>
            {STUDY_METHODS.map(m => (
              <span key={m.id} className={styles.legendBadge} style={{ background: m.color + '22', color: m.color, border: `1px solid ${m.color}44` }}>
                {m.short}
              </span>
            ))}
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.toolbar}>
          <div className={styles.filters}>
            {['all', 'in-progress', 'complete', 'untouched'].map(f => (
              <button
                key={f}
                className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All' : f === 'in-progress' ? 'In Progress' : f === 'complete' ? 'Complete' : 'Untouched'}
              </button>
            ))}
          </div>
          <button className={styles.resetBtn} onClick={() => setShowReset(true)}>
            Reset All
          </button>
        </div>

        {showReset && (
          <div className={styles.resetOverlay} onClick={() => setShowReset(false)}>
            <div className={styles.resetDialog} onClick={e => e.stopPropagation()}>
              <h3>Reset all progress?</h3>
              <p>This will clear all checkboxes. This cannot be undone.</p>
              <div className={styles.resetActions}>
                <button className={styles.cancelBtn} onClick={() => setShowReset(false)}>Cancel</button>
                <button className={styles.confirmBtn} onClick={handleReset}>Reset</button>
              </div>
            </div>
          </div>
        )}

        <div className={styles.subjects}>
          {SUBJECTS.map(subject => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              progress={progress}
              filter={filter}
              expanded={!!expandedSubjects[subject.id]}
              expandedChapters={expandedChapters}
              onToggleSubject={toggleSubject}
              onToggleChapter={toggleChapter}
              onToggle={toggle}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
