import { useMemo } from 'react';
import { getLOKey, getEmptyMethodState, STUDY_METHODS } from '../data/frmData';
import ProgressRing from './ProgressRing';
import ChapterSection from './ChapterSection';
import s from './SubjectCard.module.css';

export default function SubjectCard({
  subject, progress, filter, search, expanded,
  expandedChapters, onToggleSubject, onToggleChapter, onToggle, jumpToChapter,
}) {
  const stats = useMemo(() => {
    let los = 0, checked = 0, total = 0, losDone = 0;
    const byMethod = {};
    STUDY_METHODS.forEach(m => { byMethod[m.id] = { done: 0, total: 0 }; });
    for (const chapter of subject.chapters) {
      for (let i = 0; i < chapter.los.length; i++) {
        los++;
        const key = getLOKey(chapter.id, i);
        const state = progress[key] || getEmptyMethodState();
        const entries = Object.entries(state);
        const doneCount = entries.filter(([, v]) => v).length;
        if (doneCount === entries.length) losDone++;
        entries.forEach(([mid, done]) => {
          total++;
          byMethod[mid].total++;
          if (done) { checked++; byMethod[mid].done++; }
        });
      }
    }
    const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
    return { los, checked, total, pct, losDone, byMethod };
  }, [subject, progress]);

  // Filter chapters that have visible LOs
  const visibleChapters = useMemo(() => {
    if (filter === 'all' && !search) return subject.chapters;
    return subject.chapters.filter(chapter =>
      chapter.los.some((lo, i) => {
        if (search && !lo.toLowerCase().includes(search)) return false;
        if (filter === 'all') return true;
        const key = getLOKey(chapter.id, i);
        const state = progress[key] || getEmptyMethodState();
        const vals = Object.values(state);
        const any = vals.some(Boolean), all = vals.every(Boolean);
        if (filter === 'complete') return all;
        if (filter === 'untouched') return !any;
        if (filter === 'in-progress') return any && !all;
        return true;
      })
    );
  }, [subject, progress, filter, search]);

  if ((filter !== 'all' || search) && visibleChapters.length === 0) return null;

  const toggle = () => onToggleSubject(subject.id);

  return (
    <div className={s.card} style={{ '--c': subject.color }}>
      <button className={s.header} onClick={toggle} aria-expanded={expanded}>
        <div className={s.colorStripe} style={{ background: subject.color }} />

        <div className={s.headerBody}>
          <div className={s.titleRow}>
            <span className={s.sid} style={{ color: subject.color }}>{subject.id}</span>
            <span className={s.sname}>{subject.name}</span>
            <div className={s.headerRight}>
              <span className={s.weight}>{subject.weight}% of exam</span>
              <span className={s.chCount}>{subject.chapters.length} ch</span>
            </div>
          </div>

          <div className={s.progressRow}>
            <div className={s.track}>
              <div className={s.fill} style={{ width: `${stats.pct}%`, background: subject.color }} />
            </div>
            <span className={s.pct} style={{ color: subject.color }}>{stats.pct}%</span>
            <span className={s.losDone} style={{
              color: stats.losDone === stats.los ? '#34d399' : stats.losDone > 0 ? '#fbbf24' : 'var(--text-dim)',
            }}>
              {stats.losDone}/{stats.los} mastered
            </span>
          </div>

          <div className={s.methodDots}>
            {STUDY_METHODS.map(m => {
              const mp = stats.byMethod[m.id].total > 0
                ? Math.round((stats.byMethod[m.id].done / stats.byMethod[m.id].total) * 100) : 0;
              return (
                <div key={m.id} className={s.methodDot} title={`${m.label}: ${mp}%`}>
                  <div className={s.dotTrack}>
                    <div className={s.dotFill} style={{ width: `${mp}%`, background: m.color }} />
                  </div>
                  <span className={s.dotLabel} style={{ color: mp > 0 ? m.color : 'var(--text-dim)' }}>
                    {m.short}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className={s.ringWrap}>
          <ProgressRing pct={stats.pct} color={subject.color} size={52} stroke={4}>
            <span className={s.ringPct} style={{ color: subject.color }}>{stats.pct}%</span>
          </ProgressRing>
        </div>

        <svg
          className={`${s.chevron} ${expanded ? s.open : ''}`}
          width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {expanded && (
        <div className={s.chapters}>
          {(filter !== 'all' || search ? visibleChapters : subject.chapters).map(chapter => (
            <ChapterSection
              key={chapter.id}
              chapter={chapter}
              subjectColor={subject.color}
              progress={progress}
              filter={filter}
              search={search}
              expanded={!!expandedChapters[chapter.id]}
              onToggleChapter={onToggleChapter}
              onToggle={onToggle}
              autoExpand={jumpToChapter === chapter.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
