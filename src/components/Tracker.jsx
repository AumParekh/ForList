import { useState, useMemo, useRef, useEffect } from 'react';
import { SUBJECTS } from '../data/frmData';
import SubjectCard from './SubjectCard';
import s from './Tracker.module.css';

export default function Tracker({
  progress, expandedSubjects, expandedChapters,
  onToggle, onToggleSubject, onToggleChapter,
  jumpTo,
}) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showReset, setShowReset] = useState(false);
  const subjectRefs = useRef({});

  useEffect(() => {
    if (jumpTo?.subjectId) {
      // Auto-expand and scroll
      onToggleSubject(jumpTo.subjectId, true);
      if (jumpTo.chapterId) onToggleChapter(jumpTo.chapterId, true);
      setTimeout(() => {
        subjectRefs.current[jumpTo.subjectId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [jumpTo]);

  const q = search.trim().toLowerCase();

  return (
    <div className={s.tracker}>
      <div className={s.toolbar}>
        <div className={s.searchWrap}>
          <svg className={s.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            className={s.search}
            placeholder="Search learning objectives..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className={s.searchClear} onClick={() => setSearch('')}>×</button>
          )}
        </div>

        <div className={s.filters}>
          {['all', 'untouched', 'in-progress', 'complete'].map(f => (
            <button
              key={f}
              className={`${s.filterBtn} ${filter === f ? s.active : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : f === 'untouched' ? 'Untouched' : f === 'in-progress' ? 'In Progress' : 'Complete'}
            </button>
          ))}
        </div>
      </div>

      <div className={s.subjects}>
        {SUBJECTS.map(subject => (
          <div key={subject.id} ref={el => subjectRefs.current[subject.id] = el}>
            <SubjectCard
              subject={subject}
              progress={progress}
              filter={filter}
              search={q}
              expanded={!!expandedSubjects[subject.id]}
              expandedChapters={expandedChapters}
              onToggleSubject={onToggleSubject}
              onToggleChapter={onToggleChapter}
              onToggle={onToggle}
              jumpToChapter={jumpTo?.chapterId}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
