const PETALS = [
  {
    id: 1,
    left: '7%',
    size: 18,
    duration: '19s',
    delay: '0s',
    driftX: '48px',
    opacity: 0.48,
    fillStart: '#F2A6C0',
    fillEnd: '#7B1D43',
    blur: 0,
  },
  {
    id: 2,
    left: '16%',
    size: 13,
    duration: '24s',
    delay: '-7s',
    driftX: '-36px',
    opacity: 0.34,
    fillStart: '#8C1F48',
    fillEnd: '#3B0D23',
    blur: 1,
  },
  {
    id: 3,
    left: '27%',
    size: 16,
    duration: '21s',
    delay: '-13s',
    driftX: '62px',
    opacity: 0.42,
    fillStart: '#F5BFD2',
    fillEnd: '#8B244E',
    blur: 0,
  },
  {
    id: 4,
    left: '39%',
    size: 12,
    duration: '26s',
    delay: '-4s',
    driftX: '-42px',
    opacity: 0.28,
    fillStart: '#B74372',
    fillEnd: '#410F27',
    blur: 1.5,
  },
  {
    id: 5,
    left: '54%',
    size: 17,
    duration: '20s',
    delay: '-11s',
    driftX: '54px',
    opacity: 0.38,
    fillStart: '#F2A6C0',
    fillEnd: '#6E193C',
    blur: 0,
  },
  {
    id: 6,
    left: '68%',
    size: 14,
    duration: '23s',
    delay: '-2s',
    driftX: '-50px',
    opacity: 0.44,
    fillStart: '#E895B4',
    fillEnd: '#5B1433',
    blur: 0.5,
  },
  {
    id: 7,
    left: '79%',
    size: 20,
    duration: '18s',
    delay: '-9s',
    driftX: '38px',
    opacity: 0.5,
    fillStart: '#F5BFD2',
    fillEnd: '#7A1C42',
    blur: 0,
  },
  {
    id: 8,
    left: '89%',
    size: 14,
    duration: '25s',
    delay: '-16s',
    driftX: '-44px',
    opacity: 0.36,
    fillStart: '#A63462',
    fillEnd: '#3A0C22',
    blur: 1,
  },
  {
    id: 9,
    left: '95%',
    size: 16,
    duration: '22s',
    delay: '-6s',
    driftX: '-32px',
    opacity: 0.4,
    fillStart: '#F2A6C0',
    fillEnd: '#6A193A',
    blur: 0.5,
  },
];

const SPARKLES = [
  { id: 1, left: '12%', top: '18%', size: 3, duration: '4.2s', delay: '0.2s', color: '#F4F8FF' },
  { id: 2, left: '22%', top: '34%', size: 2, duration: '5.4s', delay: '1.1s', color: '#B8D0FF' },
  { id: 3, left: '31%', top: '14%', size: 2.5, duration: '4.8s', delay: '2.3s', color: '#D5C6FF' },
  { id: 4, left: '44%', top: '22%', size: 2, duration: '6.1s', delay: '0.7s', color: '#FFFFFF' },
  { id: 5, left: '58%', top: '16%', size: 3, duration: '4.5s', delay: '1.8s', color: '#F4F8FF' },
  { id: 6, left: '69%', top: '28%', size: 2.5, duration: '5.2s', delay: '2.9s', color: '#93B8FF' },
  { id: 7, left: '81%', top: '19%', size: 3, duration: '4.7s', delay: '0.5s', color: '#D5C6FF' },
  { id: 8, left: '88%', top: '42%', size: 2, duration: '5.8s', delay: '1.5s', color: '#B8D0FF' },
  { id: 9, left: '15%', top: '68%', size: 2.5, duration: '5.1s', delay: '2.1s', color: '#DCE7FF' },
  { id: 10, left: '28%', top: '76%', size: 2, duration: '4.4s', delay: '0.9s', color: '#93B8FF' },
  { id: 11, left: '74%', top: '72%', size: 3, duration: '4.9s', delay: '1.7s', color: '#F4F8FF' },
  { id: 12, left: '85%', top: '64%', size: 2, duration: '5.6s', delay: '2.6s', color: '#B8D0FF' },
  { id: 13, left: '48%', top: '82%', size: 2.5, duration: '5.0s', delay: '0.4s', color: '#DCE7FF' },
  { id: 14, left: '62%', top: '79%', size: 2, duration: '4.3s', delay: '2.2s', color: '#FFFFFF' },
];

export default function AtmosphereLayer({ illuminated = false, showPetals = false }) {
  return (
    <div aria-hidden="true" className="ms-atmosphere">
      <div
        className={`ms-atmosphere-bloom ${illuminated ? 'ms-atmosphere-bloom--active' : ''}`}
      />

      {SPARKLES.map((s) => (
        <span
          key={s.id}
          className="ms-ambient-sparkle"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: s.color,
            boxShadow: `0 0 ${s.size * 4}px ${s.color}`,
            '--sparkle-duration': s.duration,
            '--sparkle-delay': s.delay,
          }}
        />
      ))}

      {showPetals &&
        PETALS.map((petal) => (
        <svg
          key={petal.id}
          viewBox="0 0 28 36"
          className="ms-floating-petal"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 1.28)}px`,
            filter: petal.blur > 0 ? `blur(${petal.blur}px)` : undefined,
            '--petal-duration': petal.duration,
            '--petal-delay': petal.delay,
            '--drift-x': petal.driftX,
            '--petal-opacity': petal.opacity,
          }}
        >
          <defs>
            <linearGradient
              id={`ms-petal-grad-${petal.id}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={petal.fillStart} />
              <stop offset="100%" stopColor={petal.fillEnd} />
            </linearGradient>
          </defs>
          <path
            d="M14 2 C22 5, 27 14, 24 23 C21 31, 14 34, 12 34 C7 33, 2 25, 3 16 C4 8, 9 3, 14 2 Z"
            fill={`url(#ms-petal-grad-${petal.id})`}
          />
        </svg>
      ))}
    </div>
  );
}
