import { useMemo, useCallback, useEffect } from 'react';
import { getLOKey, getEmptyMethodState, STUDY_METHODS } from '../data/frmData';
import LORow from './LORow';
import s from './ChapterSection.module.css';

export default function ChapterSection({
  chapter, subjectColor, progress, filter, search,
  expanded, onToggleChapter, onToggle, autoExpand,
}) {
  useEffect(() => {
    if (autoExpand && !expanded) onToggleChapter(chapter.id);
  }, [autoExpand]);

  const stats = useMemo(() => {
    let done = 0, checked = 0, total = 0;
    for (let i = 0; i < chapter.los.length; i++) {
      const key = getLOKey(chapter.id, i);
      const state = progress[key] || getEmptyMethodState();
      const vals = Object.values(state);
      checked += vals.filter(Boolean).length;
      total += vals.length;
      if (vals.every(Boolean)) done++;
    }
    return { done, checked, total, pct: total > 0 ? Math.round((checked / total) * 100) : 0 };
  }, [chapter, progress]);

  const visibleLOs = useMemo(() =>
    chapter.los.map((lo, i) => ({ lo, i })).filter(({ lo, i }) => {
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
    }),
    [chapter, progress, filter, search]
  );

  const markAll = useCallback((value) => {
    chapter.los.forEach((_, i) => {
      STUDY_METHODS.forEach(m => {
        const key = getLOKey(chapter.id, i);
        const state = progress[key] || getEmptyMethodState();
        if (state[m.id] !== value) onToggle(chapter.id, i, m.id);
      });
    });
  }, [chapter, progress, onToggle]);

  if ((filter !== 'all' || search) && visibleLOs.length === 0) return null;

  const displayLOs = filter === 'all' && !search
    ? chapter.los.map((lo, i) => ({ lo, i }))
    : visibleLOs;

  const cleanChapterName = chapter.name.replace(/^Ch\.\s*\d+\s*[—-]\s*/, '');

  const statusColor = stats.done === chapter.los.length
    ? '#34d399'
    : stats.done > 0 ? '#fbbf24'
    : stats.checked > 0 ? subjectColor
    : 'var(--text-dim)';

  return (
    <div className={s.section}>
      <button
        className={s.header}
        onClick={() => onToggleChapter(chapter.id)}
        aria-expanded={expanded}
      >
        <div className={s.indicator} style={{ background: subjectColor, opacity: stats.pct / 100 * 0.8 + 0.1 }} />

        <div className={s.left}>
          <span className={s.cid} style={{ color: subjectColor }}>{chapter.id}</span>
          <div className={s.titles}>
            <span className={s.cname}>{chapter.name}</span>
            <span className={s.source}>{chapter.source}</span>
          </div>
        </div>

        <div className={s.right}>
          <div className={s.miniBar}>
            <div className={s.miniTrack}>
              <div className={s.miniFill} style={{ width: `${stats.pct}%`, background: subjectColor }} />
            </div>
          </div>
          <span className={s.cPct} style={{ color: statusColor }}>{stats.pct}%</span>
          <span className={s.loCount} style={{ color: statusColor }}>
            {stats.done}/{chapter.los.length}
          </span>
          <svg
            className={`${s.chevron} ${expanded ? s.open : ''}`}
            width="13" height="13" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className={s.body}>
          <div className={s.actions}>
            <span className={s.loCountLabel}>{chapter.los.length} learning objectives</span>
            <div className={s.actionBtns}>
              <button className={s.actionBtn} onClick={() => markAll(true)}>Mark all complete</button>
              <button className={s.actionBtn} onClick={() => markAll(false)}>Clear all</button>
            </div>
          </div>
          <div className={s.loList}>
            {displayLOs.map(({ lo, i }) => (
              <LORow
                key={i}
                lo={lo}
                loIndex={i}
                chapterId={chapter.id}
                chapterName={cleanChapterName}
                subjectColor={subjectColor}
                progress={progress}
                onToggle={onToggle}
                highlight={search}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
