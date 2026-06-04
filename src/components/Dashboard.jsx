import { useMemo, Fragment } from 'react';
import {
  SUBJECTS, STUDY_METHODS, getLOKey, getEmptyMethodState,
  computeDetailedStats, getFocusChapters, getNearlyDoneChapters,
} from '../data/frmData';
import ProgressRing from './ProgressRing';
import s from './Dashboard.module.css';

function pct(done, total) {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}

function StatCard({ label, value, sub, color }) {
  return (
    <div className={s.statCard}>
      <span className={s.statValue} style={{ color: color || 'var(--text)' }}>{value}</span>
      <span className={s.statLabel}>{label}</span>
      {sub && <span className={s.statSub}>{sub}</span>}
    </div>
  );
}

function HeatCell({ done, total, color }) {
  const p = pct(done, total);
  const opacity = p === 0 ? 0 : 0.12 + (p / 100) * 0.78;
  return (
    <div
      className={s.heatCell}
      title={`${p}% (${done}/${total} LOs)`}
      style={{ background: p === 0 ? 'var(--surface2)' : `${color}`, opacity: p === 0 ? 1 : undefined }}
    >
      <span
        className={s.heatNum}
        style={{
          color: p === 0 ? 'var(--text-dim)' : p > 50 ? '#fff' : color,
          fontWeight: p > 0 ? 700 : 400,
        }}
      >
        {p === 0 ? '—' : `${p}%`}
      </span>
      {p > 0 && (
        <div
          className={s.heatFill}
          style={{ background: color, opacity }}
        />
      )}
    </div>
  );
}

export default function Dashboard({ progress, onNavigate }) {
  const stats = useMemo(() => computeDetailedStats(SUBJECTS, progress), [progress]);
  const focusChapters = useMemo(() => getFocusChapters(SUBJECTS, progress, 5), [progress]);
  const nearlyDone = useMemo(() => getNearlyDoneChapters(SUBJECTS, progress, 4), [progress]);

  const summaryLine = (() => {
    if (stats.overallPct === 0) return 'Start studying to see your progress here.';
    if (stats.overallPct === 100) return 'All LOs fully mastered. You\'re ready for the exam!';
    if (stats.losDone > 0) return `${stats.losDone} LOs fully mastered · ${stats.totalLOs - stats.losDone - (stats.losTouched - stats.losDone)} not yet started`;
    return `${stats.losTouched} LOs in progress across all subjects.`;
  })();

  return (
    <div className={s.dashboard}>

      {/* ── Hero ── */}
      <div className={s.hero}>
        <div className={s.heroRing}>
          <ProgressRing pct={stats.overallPct} color="#818cf8" size={120} stroke={9}>
            <span className={s.heroRingPct}>{stats.overallPct}%</span>
            <span className={s.heroRingLabel}>done</span>
          </ProgressRing>
        </div>
        <div className={s.heroText}>
          <h2 className={s.heroTitle}>FRM Part 2 · 2026</h2>
          <p className={s.heroSub}>{summaryLine}</p>
          <div className={s.heroStats}>
            <StatCard label="Total LOs" value={stats.totalLOs} />
            <StatCard label="Fully Mastered" value={stats.losDone} color="#34d399" sub={`of ${stats.totalLOs}`} />
            <StatCard label="In Progress" value={stats.losTouched - stats.losDone} color="#fbbf24" />
            <StatCard label="Untouched" value={stats.totalLOs - stats.losTouched} color="var(--text-muted)" />
          </div>
        </div>
      </div>

      {/* ── Method coverage bar ── */}
      <section className={s.section}>
        <h3 className={s.sectionTitle}>Method Coverage</h3>
        <p className={s.sectionSub}>How thoroughly each study method is applied across all LOs</p>
        <div className={s.methodBars}>
          {STUDY_METHODS.map(m => {
            const p = pct(stats.byMethod[m.id].done, stats.byMethod[m.id].total);
            return (
              <div key={m.id} className={s.methodBar}>
                <div className={s.methodBarLabel}>
                  <span className={s.methodName} style={{ color: m.color }}>{m.label}</span>
                  <span className={s.methodPctNum} style={{ color: m.color }}>{p}%</span>
                </div>
                <div className={s.barTrack}>
                  <div className={s.barFill} style={{ width: `${p}%`, background: m.color }} />
                </div>
                <span className={s.methodCount}>{stats.byMethod[m.id].done}/{stats.byMethod[m.id].total} LOs</span>
              </div>
            );
          })}
        </div>
      </section>

      <div className={s.twoCol}>

        {/* ── Subject grid ── */}
        <section className={s.section}>
          <h3 className={s.sectionTitle}>Subject Progress</h3>
          <p className={s.sectionSub}>Click a subject to jump to it in the Tracker</p>
          <div className={s.subjectGrid}>
            {SUBJECTS.map(subject => {
              const sub = stats.bySubject[subject.id];
              const p = pct(sub.checked, sub.total);
              return (
                <button
                  key={subject.id}
                  className={s.subjectCard}
                  onClick={() => onNavigate(subject.id)}
                  style={{ '--c': subject.color }}
                >
                  <div className={s.subjectCardTop}>
                    <ProgressRing pct={p} color={subject.color} size={64} stroke={5}>
                      <span className={s.ringPct} style={{ color: subject.color }}>{p}%</span>
                    </ProgressRing>
                    <div className={s.subjectCardInfo}>
                      <span className={s.subjectId} style={{ color: subject.color }}>{subject.id}</span>
                      <span className={s.subjectShort}>{subject.name.split(' ').slice(0, 3).join(' ')}</span>
                      <span className={s.subjectMeta}>{subject.weight}% of exam · {subject.chapters.length} ch.</span>
                    </div>
                  </div>
                  <div className={s.subjectCardMethods}>
                    {STUDY_METHODS.map(m => {
                      const mp = pct(sub.byMethod[m.id].done, sub.byMethod[m.id].total);
                      return (
                        <div key={m.id} className={s.methodRow}>
                          <span className={s.methodShort} style={{ color: m.color }}>{m.short}</span>
                          <div className={s.methodMiniTrack}>
                            <div className={s.methodMiniFill} style={{ width: `${mp}%`, background: m.color }} />
                          </div>
                          <span className={s.methodMiniPct} style={{ color: mp > 0 ? m.color : 'var(--text-dim)' }}>{mp}%</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className={s.subjectDone}>
                    <span
                      style={{
                        color: sub.losDone === sub.los ? '#34d399' : sub.losDone > 0 ? '#fbbf24' : 'var(--text-dim)',
                      }}
                    >
                      {sub.losDone}/{sub.los} LOs fully mastered
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <div className={s.rightCol}>
          {/* ── Heatmap ── */}
          <section className={s.section}>
            <h3 className={s.sectionTitle}>Coverage Heatmap</h3>
            <p className={s.sectionSub}>% of LOs done per subject × method</p>
            <div className={s.heatmap}>
              <div className={s.heatGrid} style={{ gridTemplateColumns: `80px repeat(${STUDY_METHODS.length}, 1fr)` }}>
                <div className={s.heatCorner} />
                {STUDY_METHODS.map(m => (
                  <div key={m.id} className={s.heatColHeader} style={{ color: m.color }}>{m.short}</div>
                ))}
                {SUBJECTS.map(subject => (
                  <Fragment key={subject.id}>
                    <div className={s.heatRowLabel} style={{ color: subject.color }}>{subject.id}</div>
                    {STUDY_METHODS.map(m => (
                      <HeatCell
                        key={m.id}
                        done={stats.bySubject[subject.id].byMethod[m.id].done}
                        total={stats.bySubject[subject.id].byMethod[m.id].total}
                        color={m.color}
                      />
                    ))}
                  </Fragment>
                ))}
              </div>
            </div>
          </section>

          {/* ── Focus Areas ── */}
          {focusChapters.length > 0 && (
            <section className={s.section}>
              <h3 className={s.sectionTitle}>Study Focus</h3>
              <p className={s.sectionSub}>Chapters with the lowest completion — start here</p>
              <div className={s.focusList}>
                {focusChapters.map(({ chapter, subject, pct: p }) => (
                  <button
                    key={chapter.id}
                    className={s.focusItem}
                    onClick={() => onNavigate(subject.id, chapter.id)}
                  >
                    <div className={s.focusBar} style={{ width: `${p}%`, background: subject.color }} />
                    <div className={s.focusContent}>
                      <span className={s.focusId} style={{ color: subject.color }}>{chapter.id}</span>
                      <span className={s.focusName}>{chapter.name.replace(/^Ch\. \d+ — /, '')}</span>
                    </div>
                    <span
                      className={s.focusPct}
                      style={{ color: p === 0 ? 'var(--text-dim)' : subject.color }}
                    >
                      {p}%
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* ── Nearly done ── */}
          {nearlyDone.length > 0 && (
            <section className={s.section}>
              <h3 className={s.sectionTitle}>Almost There</h3>
              <p className={s.sectionSub}>Chapters closest to 100% — finish these off</p>
              <div className={s.focusList}>
                {nearlyDone.map(({ chapter, subject, pct: p }) => (
                  <button
                    key={chapter.id}
                    className={s.focusItem}
                    onClick={() => onNavigate(subject.id, chapter.id)}
                  >
                    <div className={s.focusBar} style={{ width: `${p}%`, background: subject.color }} />
                    <div className={s.focusContent}>
                      <span className={s.focusId} style={{ color: subject.color }}>{chapter.id}</span>
                      <span className={s.focusName}>{chapter.name.replace(/^Ch\. \d+ — /, '')}</span>
                    </div>
                    <span className={s.focusPct} style={{ color: subject.color }}>{p}%</span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
