import { useState, useCallback, useMemo, useRef } from 'react';
import { SUBJECTS, STUDY_METHODS, getLOKey, getEmptyMethodState, computeDetailedStats } from './data/frmData';
import Dashboard from './components/Dashboard';
import Tracker from './components/Tracker';
import s from './App.module.css';

const STORAGE_KEY = 'frm-tracker-v1';

function load() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
}
function save(p) { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); }

export default function App() {
  const [progress, setProgress] = useState(load);
  const [view, setView] = useState('dashboard');
  const [expandedSubjects, setExpandedSubjects] = useState({});
  const [expandedChapters, setExpandedChapters] = useState({});
  const [showReset, setShowReset] = useState(false);
  const [jumpTo, setJumpTo] = useState(null);

  const toggle = useCallback((chapterId, loIndex, methodId) => {
    setProgress(prev => {
      const key = getLOKey(chapterId, loIndex);
      const cur = prev[key] || getEmptyMethodState();
      const next = { ...prev, [key]: { ...cur, [methodId]: !cur[methodId] } };
      save(next);
      return next;
    });
  }, []);

  const toggleSubject = useCallback((id, forceOpen) => {
    setExpandedSubjects(prev => ({ ...prev, [id]: forceOpen !== undefined ? forceOpen : !prev[id] }));
  }, []);

  const toggleChapter = useCallback((id, forceOpen) => {
    setExpandedChapters(prev => ({ ...prev, [id]: forceOpen !== undefined ? forceOpen : !prev[id] }));
  }, []);

  const handleNavigate = useCallback((subjectId, chapterId) => {
    setExpandedSubjects(prev => ({ ...prev, [subjectId]: true }));
    if (chapterId) setExpandedChapters(prev => ({ ...prev, [chapterId]: true }));
    setJumpTo({ subjectId, chapterId, ts: Date.now() });
    setView('tracker');
  }, []);

  const handleReset = () => {
    setProgress({});
    save({});
    setShowReset(false);
  };

  const stats = useMemo(() => computeDetailedStats(SUBJECTS, progress), [progress]);

  return (
    <div className={s.app}>
      {/* ── Top nav ── */}
      <header className={s.header}>
        <div className={s.headerInner}>
          <div className={s.brand}>
            <div className={s.brandIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <div>
              <div className={s.brandName}>FRM Part 2</div>
              <div className={s.brandSub}>2026 Exam Tracker</div>
            </div>
          </div>

          <nav className={s.tabs}>
            <button
              className={`${s.tab} ${view === 'dashboard' ? s.tabActive : ''}`}
              onClick={() => setView('dashboard')}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
              </svg>
              Dashboard
            </button>
            <button
              className={`${s.tab} ${view === 'tracker' ? s.tabActive : ''}`}
              onClick={() => setView('tracker')}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
                <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
                <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
              </svg>
              Tracker
            </button>
          </nav>

          <div className={s.headerRight}>
            <div className={s.quickStats}>
              {SUBJECTS.map(sub => {
                const d = stats.bySubject[sub.id];
                const p = d.total > 0 ? Math.round((d.checked / d.total) * 100) : 0;
                return (
                  <button
                    key={sub.id}
                    className={s.quickStat}
                    onClick={() => handleNavigate(sub.id)}
                    title={`${sub.name}: ${p}%`}
                  >
                    <div className={s.quickBar}>
                      <div className={s.quickFill} style={{ height: `${p}%`, background: sub.color }} />
                    </div>
                    <span className={s.quickLabel} style={{ color: sub.color }}>{sub.id}</span>
                  </button>
                );
              })}
            </div>

            <div className={s.overallChip}>
              <span className={s.overallPct}>{stats.overallPct}%</span>
              <span className={s.overallLabel}>overall</span>
            </div>

            <button className={s.resetTrigger} onClick={() => setShowReset(true)} title="Reset all progress">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.95"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Overall progress strip */}
        <div className={s.progressStrip}>
          {SUBJECTS.map(sub => {
            const d = stats.bySubject[sub.id];
            const p = d.total > 0 ? (d.checked / d.total) : 0;
            return (
              <div
                key={sub.id}
                className={s.stripSegment}
                style={{ flex: sub.weight, background: sub.color, opacity: 0.15 + p * 0.75 }}
                title={`${sub.id}: ${Math.round(p * 100)}%`}
              />
            );
          })}
        </div>
      </header>

      <main className={s.main}>
        {view === 'dashboard' ? (
          <Dashboard
            key="dashboard"
            progress={progress}
            onNavigate={handleNavigate}
          />
        ) : (
          <Tracker
            key="tracker"
            progress={progress}
            expandedSubjects={expandedSubjects}
            expandedChapters={expandedChapters}
            onToggle={toggle}
            onToggleSubject={toggleSubject}
            onToggleChapter={toggleChapter}
            jumpTo={jumpTo}
          />
        )}
      </main>

      {showReset && (
        <div className={s.overlay} onClick={() => setShowReset(false)}>
          <div className={s.dialog} onClick={e => e.stopPropagation()}>
            <div className={s.dialogIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </div>
            <h3 className={s.dialogTitle}>Reset all progress?</h3>
            <p className={s.dialogBody}>All checked boxes will be cleared. This cannot be undone.</p>
            <div className={s.dialogActions}>
              <button className={s.cancelBtn} onClick={() => setShowReset(false)}>Cancel</button>
              <button className={s.dangerBtn} onClick={handleReset}>Reset everything</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
