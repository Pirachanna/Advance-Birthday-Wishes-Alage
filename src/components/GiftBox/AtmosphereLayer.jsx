const HEARTS = [
  { id: 1, left: '5%', size: 15, duration: '22s', delay: '0s', driftX: '34px', opacity: 0.72, fillStart: '#fae3a7', fillEnd: '#9a7128', blur: 0 },
  { id: 2, left: '12%', size: 11, duration: '27s', delay: '-6s', driftX: '-26px', opacity: 0.56, fillStart: '#8ef5da', fillEnd: '#0e6d56', blur: 0.3 },
  { id: 3, left: '20%', size: 13, duration: '25s', delay: '-13s', driftX: '24px', opacity: 0.52, fillStart: '#5be0bf', fillEnd: '#0c5c49', blur: 0.4 },
  { id: 4, left: '80%', size: 13, duration: '24s', delay: '-9s', driftX: '-28px', opacity: 0.55, fillStart: '#f4d386', fillEnd: '#856022', blur: 0.3 },
  { id: 5, left: '87%', size: 16, duration: '21s', delay: '-4s', driftX: '-32px', opacity: 0.74, fillStart: '#fff0c7', fillEnd: '#9e752c', blur: 0 },
  { id: 6, left: '94%', size: 11, duration: '26s', delay: '-15s', driftX: '-22px', opacity: 0.54, fillStart: '#7df0d4', fillEnd: '#0b5e4a', blur: 0.4 },
  { id: 7, left: '9%', size: 10, duration: '30s', delay: '-18s', driftX: '22px', opacity: 0.44, fillStart: '#dffdf4', fillEnd: '#14725a', blur: 0.6 },
  { id: 8, left: '91%', size: 12, duration: '28s', delay: '-11s', driftX: '-20px', opacity: 0.46, fillStart: '#f6d88f', fillEnd: '#7d591e', blur: 0.5 },
  { id: 9, left: '28%', size: 9, duration: '29s', delay: '-3s', driftX: '18px', opacity: 0.38, fillStart: '#b2fae7', fillEnd: '#10624f', blur: 0.7 },
  { id: 10, left: '72%', size: 10, duration: '26s', delay: '-16s', driftX: '-18px', opacity: 0.4, fillStart: '#ffebc0', fillEnd: '#805c20', blur: 0.6 },
];

const SPARKLES = [
  { id: 1, left: '6%', top: '12%', size: 2.5, duration: '4.2s', delay: '0.2s', color: '#fff8e6' },
  { id: 2, left: '14%', top: '28%', size: 2.2, duration: '5.4s', delay: '1.1s', color: '#7cf0d1' },
  { id: 3, left: '22%', top: '10%', size: 2.3, duration: '4.8s', delay: '2.1s', color: '#f5d488' },
  { id: 4, left: '75%', top: '12%', size: 2.4, duration: '4.4s', delay: '0.6s', color: '#c8fdef' },
  { id: 5, left: '84%', top: '24%', size: 2.6, duration: '4.9s', delay: '1.8s', color: '#f8dc94' },
  { id: 6, left: '93%', top: '16%', size: 2.1, duration: '5.2s', delay: '1.0s', color: '#f2fff9' },
  { id: 7, left: '8%', top: '54%', size: 2.1, duration: '5.1s', delay: '0.4s', color: '#6be6c6' },
  { id: 8, left: '91%', top: '56%', size: 2.3, duration: '4.6s', delay: '1.4s', color: '#fae0a0' },
  { id: 9, left: '18%', top: '72%', size: 2.0, duration: '5.6s', delay: '2.5s', color: '#d8fcf2' },
  { id: 10, left: '82%', top: '74%', size: 2.0, duration: '5.0s', delay: '0.8s', color: '#f0cc78' },
  { id: 11, left: '11%', top: '42%', size: 1.8, duration: '3.9s', delay: '1.7s', color: '#fffbf0' },
  { id: 12, left: '88%', top: '40%', size: 1.8, duration: '4.3s', delay: '0.3s', color: '#aaf7e3' },
  { id: 13, left: '26%', top: '48%', size: 1.6, duration: '5.8s', delay: '2.9s', color: '#f8dfa0' },
  { id: 14, left: '74%', top: '46%', size: 1.6, duration: '5.5s', delay: '1.3s', color: '#8af4d8' },
];

export default function AtmosphereLayer({ illuminated = false, showPetals = false }) {
  return (
    <div aria-hidden="true" className="ms-atmosphere">
      <div
        className={`ms-atmosphere-bloom ${illuminated ? 'ms-atmosphere-bloom--active' : ''}`}
      />

      {/* Luminous champagne-gold & aurora-mint floating starlight particles */}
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

      {/* Falling heart-shaped champagne-gold & emerald-jade petals */}
      {showPetals &&
        HEARTS.map((heart) => (
          <svg
            key={heart.id}
            viewBox="0 0 28 26"
            className="ms-floating-petal"
            style={{
              left: heart.left,
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              filter:
                heart.blur > 0
                  ? `blur(${heart.blur}px) drop-shadow(0 0 6px rgba(92, 228, 194, 0.5))`
                  : 'drop-shadow(0 0 8px rgba(242, 202, 116, 0.6))',
              '--petal-duration': heart.duration,
              '--petal-delay': heart.delay,
              '--drift-x': heart.driftX,
              '--petal-opacity': heart.opacity,
            }}
          >
            <defs>
              <linearGradient
                id={`p8-heart-grad-${heart.id}`}
                x1="15%"
                y1="0%"
                x2="85%"
                y2="100%"
              >
                <stop offset="0%" stopColor={heart.fillStart} />
                <stop offset="100%" stopColor={heart.fillEnd} />
              </linearGradient>
            </defs>
            <path
              d="M14 23.6 C14 23.6, 2.4 16.0, 2.4 8.6 C2.4 4.6, 5.5 1.8, 9.1 1.8 C11.3 1.8, 13.2 3.0, 14 4.8 C14.8 3.0, 16.7 1.8, 18.9 1.8 C22.5 1.8, 25.6 4.6, 25.6 8.6 C25.6 16.0, 14 23.6, 14 23.6 Z"
              fill={`url(#p8-heart-grad-${heart.id})`}
            />
            <path
              d="M7.6 6.2 C8.5 4.8, 10.2 4.5, 11.4 5.2"
              stroke="rgba(255, 250, 232, 0.72)"
              strokeWidth="1.25"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        ))}
    </div>
  );
}
