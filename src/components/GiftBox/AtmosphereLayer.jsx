const PETALS = [
  { id: 1, left: '5%', size: 16, duration: '19s', delay: '0s', driftX: '52px', opacity: 0.78, fillStart: '#FFE0EA', fillEnd: '#C85E84', blur: 0 },
  { id: 2, left: '12%', size: 12, duration: '24s', delay: '-6s', driftX: '-38px', opacity: 0.62, fillStart: '#FFF1D2', fillEnd: '#DCA45E', blur: 0.5 },
  { id: 3, left: '19%', size: 15, duration: '21s', delay: '-12s', driftX: '58px', opacity: 0.72, fillStart: '#FAD0DF', fillEnd: '#B85478', blur: 0 },
  { id: 4, left: '27%', size: 11, duration: '26s', delay: '-4s', driftX: '-42px', opacity: 0.55, fillStart: '#FFF6DE', fillEnd: '#E7B876', blur: 0.8 },
  { id: 5, left: '34%', size: 13, duration: '23s', delay: '-16s', driftX: '46px', opacity: 0.64, fillStart: '#FBD7E3', fillEnd: '#CE6F92', blur: 0.3 },
  { id: 6, left: '66%', size: 13, duration: '22s', delay: '-9s', driftX: '44px', opacity: 0.66, fillStart: '#FFF0CB', fillEnd: '#D89B54', blur: 0.2 },
  { id: 7, left: '74%', size: 16, duration: '18s', delay: '-14s', driftX: '-48px', opacity: 0.78, fillStart: '#FFDCE8', fillEnd: '#C45980', blur: 0 },
  { id: 8, left: '82%', size: 12, duration: '23s', delay: '-3s', driftX: '-34px', opacity: 0.62, fillStart: '#F9CDD9', fillEnd: '#AA4E71', blur: 0.4 },
  { id: 9, left: '90%', size: 14, duration: '20s', delay: '-11s', driftX: '-46px', opacity: 0.74, fillStart: '#FFF5DA', fillEnd: '#E0AC67', blur: 0 },
  { id: 10, left: '95%', size: 11, duration: '25s', delay: '-7s', driftX: '-32px', opacity: 0.58, fillStart: '#FCD6E2', fillEnd: '#C66689', blur: 0.6 },
];

const MINI_HEARTS = [
  { id: 1, left: '8%', size: 11, duration: '18s', delay: '-5s', driftX: '24px' },
  { id: 2, left: '17%', size: 9, duration: '22s', delay: '-13s', driftX: '-18px' },
  { id: 3, left: '25%', size: 10, duration: '20s', delay: '-2s', driftX: '14px' },
  { id: 4, left: '75%', size: 10, duration: '21s', delay: '-10s', driftX: '-16px' },
  { id: 5, left: '83%', size: 9, duration: '20s', delay: '-8s', driftX: '16px' },
  { id: 6, left: '92%', size: 11, duration: '19s', delay: '-15s', driftX: '-22px' },
];

const SPARKLES = [
  { id: 1, left: '6%', top: '12%', size: 3, duration: '4.1s', delay: '0.2s', color: '#FFF5D6' },
  { id: 2, left: '15%', top: '26%', size: 2.2, duration: '5.5s', delay: '1.1s', color: '#F9CBD8' },
  { id: 3, left: '24%', top: '10%', size: 2.6, duration: '4.8s', delay: '2.3s', color: '#FFE3A8' },
  { id: 4, left: '34%', top: '18%', size: 2.2, duration: '4.6s', delay: '0.8s', color: '#FFF9EC' },
  { id: 5, left: '42%', top: '9%', size: 2.5, duration: '4.4s', delay: '1.8s', color: '#F6D395' },
  { id: 6, left: '60%', top: '11%', size: 2.8, duration: '4.7s', delay: '0.5s', color: '#FFF5D8' },
  { id: 7, left: '70%', top: '15%', size: 3, duration: '4.6s', delay: '2.1s', color: '#F9C4D6' },
  { id: 8, left: '79%', top: '22%', size: 2.4, duration: '4.4s', delay: '0.9s', color: '#FFE5B2' },
  { id: 9, left: '88%', top: '14%', size: 2.8, duration: '4.9s', delay: '1.7s', color: '#FFF7E4' },
  { id: 10, left: '94%', top: '28%', size: 2.2, duration: '5.2s', delay: '2.5s', color: '#F7C2D5' },
  { id: 11, left: '9%', top: '42%', size: 2.4, duration: '5.0s', delay: '0.4s', color: '#FFE2A6' },
  { id: 12, left: '19%', top: '48%', size: 2.2, duration: '4.7s', delay: '1.6s', color: '#FFF7E8' },
  { id: 13, left: '82%', top: '46%', size: 2.3, duration: '4.8s', delay: '1.3s', color: '#F9CEDB' },
  { id: 14, left: '92%', top: '40%', size: 2.6, duration: '4.5s', delay: '2.2s', color: '#FFE2A8' },
];

export default function AtmosphereLayer({ illuminated = false, showPetals = false }) {
  return (
    <div aria-hidden="true" className="ms-atmosphere">
      <div
        className={`ms-atmosphere-bloom ${illuminated ? 'ms-atmosphere-bloom--active' : ''}`}
      />

      {/* Drifting tiny champagne-gold & rose heart motes framing the twilight sky */}
      {MINI_HEARTS.map((h) => (
        <svg
          key={h.id}
          viewBox="0 0 24 22"
          className="cel-mini-heart"
          style={{
            left: h.left,
            width: `${h.size}px`,
            height: `${h.size}px`,
            '--mh-duration': h.duration,
            '--mh-delay': h.delay,
            '--mh-drift': h.driftX,
          }}
        >
          <path
            d="M12 20.4 C12 20.4, 2 13.8, 2 7.2 C2 3.8, 4.7 1.4, 7.8 1.4 C9.8 1.4, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.4, 16.2 1.4 C19.3 1.4, 22 3.8, 22 7.2 C22 13.8, 12 20.4, 12 20.4 Z"
            fill={h.id % 2 === 0 ? '#FFE7B5' : '#F8C4D6'}
          />
        </svg>
      ))}

      {/* Crisp twinkling upper-sky champagne & blush starlight */}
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
            boxShadow: `0 0 ${s.size * 4.5}px ${s.color}`,
            '--sparkle-duration': s.duration,
            '--sparkle-delay': s.delay,
          }}
        />
      ))}

      {/* Soft drifting rose-blush petals & golden starlight specks */}
      {showPetals &&
        PETALS.map((petal) => (
          <svg
            key={petal.id}
            viewBox="0 0 28 28"
            className="ms-floating-petal"
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size}px`,
              filter: petal.blur > 0 ? `blur(${petal.blur}px)` : undefined,
              '--petal-duration': petal.duration,
              '--petal-delay': petal.delay,
              '--drift-x': petal.driftX,
              '--petal-opacity': petal.opacity,
            }}
          >
            <defs>
              <linearGradient
                id={`p6-petal-grad-${petal.id}`}
                x1="10%"
                y1="0%"
                x2="90%"
                y2="100%"
              >
                <stop offset="0%" stopColor={petal.fillStart} />
                <stop offset="100%" stopColor={petal.fillEnd} />
              </linearGradient>
            </defs>
            {petal.id % 2 === 1 ? (
              <path
                d="M14 2 C21 6, 25 14, 20 22 C17 26, 11 26, 8 22 C3 14, 7 6, 14 2 Z"
                fill={`url(#p6-petal-grad-${petal.id})`}
              />
            ) : (
              <path
                d="M14 1 L16.8 10.2 L26 14 L16.8 17.8 L14 27 L11.2 17.8 L2 14 L11.2 10.2 Z"
                fill={`url(#p6-petal-grad-${petal.id})`}
              />
            )}
          </svg>
        ))}
    </div>
  );
}
