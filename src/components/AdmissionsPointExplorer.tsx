import { useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import admissionsData from '../data/admissions.json';

export default function AdmissionsPointExplorer() {
  const [selectedClass, setSelectedClass] = useState(admissionsData.ageCriteria[0].id);
  const [distanceId, setDistanceId] = useState(admissionsData.pointSystem.distanceBands[0].id);
  const [hasSibling, setHasSibling] = useState(false);
  const [isStaffChild, setIsStaffChild] = useState(false);

  const classInfo =
    admissionsData.ageCriteria.find((c) => c.id === selectedClass) || admissionsData.ageCriteria[0];
  const distanceBand =
    admissionsData.pointSystem.distanceBands.find((b) => b.id === distanceId) ||
    admissionsData.pointSystem.distanceBands[0];

  const siblingPoints = hasSibling ? 30 : 0;
  const staffPoints = isStaffChild ? 20 : 0;
  const totalPoints = distanceBand.points + siblingPoints + staffPoints;

  return (
    <div
      style={{
        borderRadius: 'var(--radius-lg)',
        background: 'linear-gradient(160deg, #211424 0%, #371621 100%)',
        border: '1px solid var(--gold-hairline-strong)',
        padding: 'clamp(1.5rem, 3.5vw, 2.75rem)',
        color: 'var(--warm-ivory)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '2rem 3rem',
          alignItems: 'start',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <span className="eyebrow" style={{ marginBottom: '0.65rem' }}>
              INTERACTIVE ELIGIBILITY &amp; 100-POINT EXPLORER
            </span>
            <h3 className="display-md" style={{ color: 'var(--warm-ivory)' }}>
              Understand your <em>2027–28</em> criteria at a glance.
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-light-muted)', marginTop: '0.5rem' }}>
              A pure client-side guide for parents — no personal data is collected or transmitted.
            </p>
          </div>

          {/* Step 1: Class */}
          <div>
            <p style={{ fontSize: '0.78rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--luminous-gold)', marginBottom: '0.65rem', fontWeight: 600 }}>
              1. Target Entry Class (Age as on 31 March)
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.5rem' }}>
              {admissionsData.ageCriteria.map((item) => {
                const active = item.id === selectedClass;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedClass(item.id)}
                    style={{
                      padding: '0.7rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${active ? 'var(--luminous-gold)' : 'rgba(199,155,86,0.25)'}`,
                      background: active ? 'rgba(234, 193, 128, 0.16)' : 'rgba(23, 14, 25, 0.45)',
                      color: 'var(--warm-ivory)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontSize: '0.84rem',
                      fontWeight: active ? 600 : 500,
                    }}
                  >
                    <span style={{ display: 'block' }}>{item.className.split(' (')[0]}</span>
                    <span style={{ display: 'block', fontSize: '0.74rem', color: 'var(--luminous-gold)', marginTop: '0.15rem' }}>
                      {item.age}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Distance */}
          <div>
            <p style={{ fontSize: '0.78rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--luminous-gold)', marginBottom: '0.65rem', fontWeight: 600 }}>
              2. Residential Distance from MAGS (Sector-22, Rohini)
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {admissionsData.pointSystem.distanceBands.map((band) => {
                const active = band.id === distanceId;
                return (
                  <button
                    key={band.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDistanceId(band.id)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.78rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${active ? 'var(--luminous-gold)' : 'rgba(199,155,86,0.25)'}`,
                      background: active ? 'rgba(234, 193, 128, 0.16)' : 'rgba(23, 14, 25, 0.45)',
                      color: 'var(--warm-ivory)',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{band.label}</span>
                    <span style={{ fontWeight: 700, color: 'var(--luminous-gold)', whiteSpace: 'nowrap' }}>
                      {band.points} pts
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Additional Points */}
          <div>
            <p style={{ fontSize: '0.78rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--luminous-gold)', marginBottom: '0.65rem', fontWeight: 600 }}>
              3. Additional Criteria (If Applicable)
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <button
                type="button"
                aria-pressed={hasSibling}
                onClick={() => setHasSibling((v) => !v)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.78rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${hasSibling ? 'var(--luminous-gold)' : 'rgba(199,155,86,0.25)'}`,
                  background: hasSibling ? 'rgba(234, 193, 128, 0.16)' : 'rgba(23, 14, 25, 0.45)',
                  color: 'var(--warm-ivory)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.9rem' }}>
                  <CheckCircle2 size={16} color={hasSibling ? '#EAC180' : 'rgba(248,243,233,0.35)'} aria-hidden="true" />
                  <span>Sibling currently studying at MAGS</span>
                </span>
                <span style={{ fontWeight: 700, color: 'var(--luminous-gold)' }}>+30 pts</span>
              </button>

              <button
                type="button"
                aria-pressed={isStaffChild}
                onClick={() => setIsStaffChild((v) => !v)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.78rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${isStaffChild ? 'var(--luminous-gold)' : 'rgba(199,155,86,0.25)'}`,
                  background: isStaffChild ? 'rgba(234, 193, 128, 0.16)' : 'rgba(23, 14, 25, 0.45)',
                  color: 'var(--warm-ivory)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.9rem' }}>
                  <CheckCircle2 size={16} color={isStaffChild ? '#EAC180' : 'rgba(248,243,233,0.35)'} aria-hidden="true" />
                  <span>Child of MAGS School Staff</span>
                </span>
                <span style={{ fontWeight: 700, color: 'var(--luminous-gold)' }}>+20 pts</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Illustrative Score Summary */}
        <div
          aria-live="polite"
          style={{
            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(23, 14, 25, 0.72)',
            border: '1px solid var(--gold-hairline)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', borderBottom: '1px solid rgba(199,155,86,0.2)', paddingBottom: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--antique-gold)' }}>
                ILLUSTRATIVE ENTRY POINTS
              </span>
              <h4 className="display-sm" style={{ color: 'var(--warm-ivory)', marginTop: '0.25rem' }}>
                {classInfo.className}
              </h4>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span
                data-points-total
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                  lineHeight: 1,
                  color: 'var(--luminous-gold)',
                  fontWeight: 600,
                }}
              >
                {totalPoints}
              </span>
              <span style={{ fontSize: '0.95rem', color: 'var(--text-light-subtle)' }}> / 100</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div
            aria-hidden="true"
            style={{
              height: '8px',
              borderRadius: '999px',
              background: 'rgba(248, 243, 233, 0.12)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${totalPoints}%`,
                height: '100%',
                background: 'linear-gradient(90deg, var(--antique-gold), var(--luminous-gold))',
                transition: 'width 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </div>

          <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <dt style={{ color: 'var(--text-light-muted)' }}>Age Requirement (on 31 March)</dt>
              <dd style={{ margin: 0, fontWeight: 600, color: 'var(--warm-ivory)' }}>{classInfo.age}</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <dt style={{ color: 'var(--text-light-muted)' }}>Distance ({distanceBand.label})</dt>
              <dd style={{ margin: 0, fontWeight: 600, color: 'var(--luminous-gold)' }}>{distanceBand.points} pts</dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <dt style={{ color: 'var(--text-light-muted)' }}>Sibling at MAGS</dt>
              <dd style={{ margin: 0, fontWeight: 600, color: siblingPoints ? 'var(--luminous-gold)' : 'var(--text-light-subtle)' }}>
                {siblingPoints} pts
              </dd>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <dt style={{ color: 'var(--text-light-muted)' }}>Child of School Staff</dt>
              <dd style={{ margin: 0, fontWeight: 600, color: staffPoints ? 'var(--luminous-gold)' : 'var(--text-light-subtle)' }}>
                {staffPoints} pts
              </dd>
            </div>
          </dl>

          <p
            style={{
              display: 'flex',
              gap: '0.6rem',
              alignItems: 'flex-start',
              fontSize: '0.82rem',
              lineHeight: 1.6,
              color: 'var(--text-light-subtle)',
              paddingTop: '0.9rem',
              borderTop: '1px solid rgba(199,155,86,0.18)',
            }}
          >
            <Info size={16} color="#C79B56" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <span>
              {admissionsData.pointSystem.tieBreaking} Final eligibility and verification rest with the school admission committee under DoE NCT of Delhi norms.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
