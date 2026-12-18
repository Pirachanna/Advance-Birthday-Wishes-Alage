const PETALS = [
  { id: 1, left: '4%', size: 19, duration: '18s', delay: '0s', driftX: '54px', opacity: 0.7, fillStart: '#FFE5F0', fillEnd: '#C978A4', blur: 0 },
  { id: 2, left: '11%', size: 14, duration: '24s', delay: '-6s', driftX: '-42px', opacity: 0.5, fillStart: '#D7A3CB', fillEnd: '#6B427E', blur: 1 },
  { id: 3, left: '19%', size: 17, duration: '20s', delay: '-12s', driftX: '64px', opacity: 0.62, fillStart: '#FFD9E9', fillEnd: '#B96B9B', blur: 0 },
  { id: 4, left: '26%', size: 12, duration: '25s', delay: '-4s', driftX: '-46px', opacity: 0.44, fillStart: '#E2B8DE', fillEnd: '#774D8F', blur: 1.3 },
  { id: 5, left: '34%', size: 15, duration: '22s', delay: '-15s', driftX: '48px', opacity: 0.52, fillStart: '#FFE2EF', fillEnd: '#C274A0', blur: 0.3 },
  { id: 6, left: '43%', size: 16, duration: '19s', delay: '-9s', driftX: '-38px', opacity: 0.54, fillStart: '#F5CEE5', fillEnd: '#985A94', blur: 0.4 },
  { id: 7, left: '52%', size: 13, duration: '23s', delay: '-2s', driftX: '56px', opacity: 0.48, fillStart: '#FFE8F3', fillEnd: '#C3729F', blur: 0.6 },
  { id: 8, left: '61%', size: 19, duration: '17s', delay: '-11s', driftX: '-52px', opacity: 0.66, fillStart: '#FAD0E3', fillEnd: '#B46394', blur: 0 },
  { id: 9, left: '69%', size: 15, duration: '22s', delay: '-5s', driftX: '42px', opacity: 0.58, fillStart: '#FFE4F0', fillEnd: '#A96191', blur: 0.2 },
  { id: 10, left: '77%', size: 13, duration: '25s', delay: '-14s', driftX: '-44px', opacity: 0.46, fillStart: '#CA93C3', fillEnd: '#5D3670', blur: 1 },
  { id: 11, left: '84%', size: 18, duration: '19s', delay: '-7s', driftX: '-36px', opacity: 0.64, fillStart: '#FBD2E4', fillEnd: '#A96191', blur: 0 },
  { id: 12, left: '91%', size: 14, duration: '24s', delay: '-16s', driftX: '-48px', opacity: 0.5, fillStart: '#F6CFE6', fillEnd: '#8B4E8A', blur: 0.7 },
  { id: 13, left: '96%', size: 12, duration: '26s', delay: '-10s', driftX: '-34px', opacity: 0.42, fillStart: '#E4BBE0', fillEnd: '#6E4582', blur: 1.2 },
  { id: 14, left: '15%', size: 20, duration: '21s', delay: '-17s', driftX: '52px', opacity: 0.56, fillStart: '#FFE8F2', fillEnd: '#C1719F', blur: 0.3 },
  { id: 15, left: '48%', size: 14, duration: '26s', delay: '-13s', driftX: '-44px', opacity: 0.44, fillStart: '#F8D4E6', fillEnd: '#9B5B96', blur: 0.8 },
  { id: 16, left: '73%', size: 16, duration: '20s', delay: '-18s', driftX: '40px', opacity: 0.54, fillStart: '#FDDCEB', fillEnd: '#A95E92', blur: 0.3 },
];

const BOKEH_ORBS = [
  { id: 1, left: '8%', top: '26%', size: 54, duration: '8.5s', delay: '0s', color: 'rgba(247, 192, 224, 0.14)' },
  { id: 2, left: '16%', top: '62%', size: 72, duration: '10.2s', delay: '-2.5s', color: 'rgba(182, 138, 228, 0.13)' },
  { id: 3, left: '25%', top: '82%', size: 46, duration: '9.1s', delay: '-4.2s', color: 'rgba(255, 224, 240, 0.12)' },
  { id: 4, left: '76%', top: '24%', size: 64, duration: '9.6s', delay: '-1.4s', color: 'rgba(244, 178, 214, 0.15)' },
  { id: 5, left: '86%', top: '58%', size: 80, duration: '11.4s', delay: '-3.8s', color: 'rgba(196, 146, 232, 0.14)' },
  { id: 6, left: '70%', top: '84%', size: 52, duration: '8.8s', delay: '-5.1s', color: 'rgba(255, 220, 238, 0.12)' },
  { id: 7, left: '36%', top: '16%', size: 40, duration: '7.8s', delay: '-1.9s', color: 'rgba(220, 196, 250, 0.11)' },
  { id: 8, left: '62%', top: '14%', size: 44, duration: '8.2s', delay: '-3.1s', color: 'rgba(247, 198, 226, 0.12)' },
  { id: 9, left: '6%', top: '76%', size: 58, duration: '10.6s', delay: '-6s', color: 'rgba(242, 180, 216, 0.13)' },
  { id: 10, left: '92%', top: '78%', size: 60, duration: '9.8s', delay: '-4.6s', color: 'rgba(186, 146, 234, 0.13)' },
];

const SPARKLES = [
  { id: 1, left: '7%', top: '14%', size: 3.2, duration: '4.1s', delay: '0.2s', color: '#FFF7FC' },
  { id: 2, left: '14%', top: '28%', size: 2.2, duration: '5.5s', delay: '1.1s', color: '#F7C6DC' },
  { id: 3, left: '21%', top: '11%', size: 2.8, duration: '4.8s', delay: '2.3s', color: '#E2D4FB' },
  { id: 4, left: '29%', top: '22%', size: 2.2, duration: '6.2s', delay: '0.7s', color: '#FFFFFF' },
  { id: 5, left: '38%', top: '10%', size: 3, duration: '4.4s', delay: '1.8s', color: '#FFE8F3' },
  { id: 6, left: '47%', top: '16%', size: 2.4, duration: '5.2s', delay: '2.9s', color: '#F4B0CF' },
  { id: 7, left: '56%', top: '12%', size: 3, duration: '4.7s', delay: '0.5s', color: '#FFF6FB' },
  { id: 8, left: '65%', top: '24%', size: 2.2, duration: '5.8s', delay: '1.5s', color: '#D8C8F6' },
  { id: 9, left: '74%', top: '13%', size: 3.2, duration: '4.6s', delay: '2.1s', color: '#F7CCE1' },
  { id: 10, left: '83%', top: '20%', size: 2.6, duration: '4.4s', delay: '0.9s', color: '#EBD4FA' },
  { id: 11, left: '92%', top: '15%', size: 3, duration: '4.9s', delay: '1.7s', color: '#FFF5FB' },
  { id: 12, left: '88%', top: '38%', size: 2.2, duration: '5.6s', delay: '2.6s', color: '#E1D2F8' },
  { id: 13, left: '10%', top: '44%', size: 2.6, duration: '5.0s', delay: '0.4s', color: '#F7C9DE' },
  { id: 14, left: '18%', top: '54%', size: 2.2, duration: '4.3s', delay: '2.2s', color: '#FFFFFF' },
  { id: 15, left: '12%', top: '70%', size: 2.8, duration: '5.3s', delay: '1.4s', color: '#F8D0E4' },
  { id: 16, left: '24%', top: '78%', size: 2.4, duration: '4.6s', delay: '0.8s', color: '#E6D6FB' },
  { id: 17, left: '34%', top: '86%', size: 2.8, duration: '5.4s', delay: '1.9s', color: '#FFF6FB' },
  { id: 18, left: '66%', top: '85%', size: 2.4, duration: '4.8s', delay: '0.6s', color: '#F7C6DC' },
  { id: 19, left: '78%', top: '74%', size: 3, duration: '5.1s', delay: '2.4s', color: '#FFFFFF' },
  { id: 20, left: '89%', top: '66%', size: 2.6, duration: '4.5s', delay: '1.2s', color: '#E2D4FB' },
  { id: 21, left: '94%', top: '82%', size: 2.2, duration: '5.7s', delay: '2.8s', color: '#FFE8F3' },
  { id: 22, left: '6%', top: '88%', size: 2.5, duration: '4.9s', delay: '1.6s', color: '#F4B0CF' },
  { id: 23, left: '72%', top: '42%', size: 2.2, duration: '5.2s', delay: '0.3s', color: '#FFF7FC' },
  { id: 24, left: '28%', top: '40%', size: 2.0, duration: '6.0s', delay: '2.0s', color: '#F8D4E6' },
];

export default function AtmosphereLayer({ illuminated = false, showPetals = false }) {
  return (
    <div aria-hidden="true" className="ms-atmosphere">
      <div
        className={`ms-atmosphere-bloom ${illuminated ? 'ms-atmosphere-bloom--active' : ''}`}
      />

      {/* Soft dreamy floating bokeh lights filling upper/lower & side spaces */}
      {BOKEH_ORBS.map((orb) => (
        <span
          key={orb.id}
          className="p6-bokeh-orb"
          style={{
            left: orb.left,
            top: orb.top,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 72%)`,
            '--bokeh-duration': orb.duration,
            '--bokeh-delay': orb.delay,
          }}
        />
      ))}

      {/* Rich twinkling stardust field */}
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

      {/* Drifting cherry-blossom petals */}
      {showPetals &&
        PETALS.map((petal) => (
          <svg
            key={petal.id}
            viewBox="0 0 32 40"
            className="ms-floating-petal"
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 1.25)}px`,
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
                x1="15%"
                y1="0%"
                x2="85%"
                y2="100%"
              >
                <stop offset="0%" stopColor={petal.fillStart} />
                <stop offset="100%" stopColor={petal.fillEnd} />
              </linearGradient>
            </defs>
            <path
              d="M16 3 C22 2, 29 9, 28 20 C27 30, 20 36, 16 37 C11 36, 4 29, 4 19 C4 9, 10 2, 14.5 6 C15.2 6.8, 15.8 5, 16 3 Z"
              fill={`url(#p6-petal-grad-${petal.id})`}
            />
            <path
              d="M16 9 C17 17, 16.5 25, 15.5 33"
              stroke="rgba(255, 248, 252, 0.36)"
              strokeWidth="0.9"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        ))}
    </div>
  );
}
