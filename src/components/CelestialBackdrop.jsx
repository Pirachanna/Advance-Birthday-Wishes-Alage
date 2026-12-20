import './CelestialBackdrop.css';

const STARS = [
  { id: 1, x: '6%', y: '10%', s: 2.4, d: '3.6s', delay: '-0.4s', c: '#FFF8DC' },
  { id: 2, x: '13%', y: '22%', s: 1.6, d: '4.8s', delay: '-1.9s', c: '#CFE0FF' },
  { id: 3, x: '19%', y: '8%', s: 2.1, d: '4.1s', delay: '-2.7s', c: '#FFE7A3' },
  { id: 4, x: '27%', y: '16%', s: 1.4, d: '5.3s', delay: '-0.8s', c: '#FFFFFF' },
  { id: 5, x: '34%', y: '6%', s: 2.6, d: '3.9s', delay: '-1.5s', c: '#FFF5CC' },
  { id: 6, x: '41%', y: '24%', s: 1.5, d: '5.6s', delay: '-3.1s', c: '#B8D1FF' },
  { id: 7, x: '48%', y: '11%', s: 2.2, d: '4.3s', delay: '-2.2s', c: '#FFE49C' },
  { id: 8, x: '56%', y: '7%', s: 1.7, d: '4.9s', delay: '-0.6s', c: '#FFFFFF' },
  { id: 9, x: '63%', y: '19%', s: 2.5, d: '3.8s', delay: '-2.9s', c: '#FFF4C8' },
  { id: 10, x: '71%', y: '10%', s: 1.8, d: '5.1s', delay: '-1.2s', c: '#C6DAFF' },
  { id: 11, x: '79%', y: '15%', s: 2.4, d: '4.2s', delay: '-3.4s', c: '#FFE7A3' },
  { id: 12, x: '86%', y: '6%', s: 1.6, d: '4.7s', delay: '-0.9s', c: '#FFFFFF' },
  { id: 13, x: '93%', y: '18%', s: 2.2, d: '3.9s', delay: '-2.0s', c: '#FFF6D6' },
  { id: 14, x: '9%', y: '38%', s: 1.8, d: '5.4s', delay: '-1.6s', c: '#FFE49C' },
  { id: 15, x: '23%', y: '33%', s: 1.4, d: '4.6s', delay: '-3.0s', c: '#CFE0FF' },
  { id: 16, x: '38%', y: '36%', s: 1.7, d: '5.0s', delay: '-0.5s', c: '#FFF8DC' },
  { id: 17, x: '59%', y: '31%', s: 1.5, d: '4.4s', delay: '-2.4s', c: '#FFFFFF' },
  { id: 18, x: '74%', y: '34%', s: 2.0, d: '5.2s', delay: '-1.1s', c: '#FFE7A3' },
  { id: 19, x: '89%', y: '36%', s: 1.6, d: '4.5s', delay: '-2.8s', c: '#B8D1FF' },
  { id: 20, x: '16%', y: '52%', s: 1.9, d: '5.1s', delay: '-1.3s', c: '#FFF4C8' },
  { id: 21, x: '83%', y: '52%', s: 2.0, d: '4.8s', delay: '-0.7s', c: '#FFE49C' },
  { id: 22, x: '5%', y: '62%', s: 1.5, d: '5.5s', delay: '-2.1s', c: '#CFE0FF' },
  { id: 23, x: '94%', y: '64%', s: 1.7, d: '4.3s', delay: '-1.8s', c: '#FFF8DC' },
  { id: 24, x: '31%', y: '48%', s: 1.5, d: '5.8s', delay: '-3.2s', c: '#FFE7A3' },
  { id: 25, x: '68%', y: '46%', s: 1.4, d: '4.9s', delay: '-0.3s', c: '#FFFFFF' },
  { id: 26, x: '52%', y: '21%', s: 1.5, d: '5.7s', delay: '-2.6s', c: '#D8E7FF' },
  { id: 27, x: '8%', y: '27%', s: 1.4, d: '4.2s', delay: '-3.5s', c: '#FFF5CC' },
  { id: 28, x: '96%', y: '28%', s: 1.9, d: '4.6s', delay: '-1.4s', c: '#FFE49C' },
];

const STARBURSTS = [
  { id: 1, x: '11%', y: '18%', size: 16, delay: '-0.6s', duration: '5.2s' },
  { id: 2, x: '29%', y: '12%', size: 11, delay: '-2.1s', duration: '6.4s' },
  { id: 3, x: '72%', y: '20%', size: 18, delay: '-1.3s', duration: '5.6s' },
  { id: 4, x: '88%', y: '14%', size: 13, delay: '-3.0s', duration: '6.1s' },
  { id: 5, x: '22%', y: '42%', size: 10, delay: '-1.8s', duration: '7.0s' },
  { id: 6, x: '80%', y: '40%', size: 12, delay: '-2.6s', duration: '6.6s' },
];

/**
 * Pure animated CSS/SVG Sapphire & Celestial Gold backdrop.
 * Zero raster photos — renders smoothly across PC, tablet, ultrawide, and mobile.
 *
 * When `variant="reveal"`, also displays an artistic romantic silhouette:
 * Boy on the left standing tall, holding the girl lifted on his hips
 * with her legs wrapped around his waist, sharing a close kiss,
 * hair & silk shawl billowing softly in the celestial breeze.
 *
 * @param {{ variant?: 'gift' | 'reveal', illuminated?: boolean }} props
 */
export default function CelestialBackdrop({ variant = 'gift', illuminated = false }) {
  const isReveal = variant === 'reveal';

  return (
    <div
      aria-hidden="true"
      className={`cel-backdrop cel-backdrop--${variant} ${illuminated ? 'cel-backdrop--lit' : ''}`}
    >
      {/* 1. Deep Royal Sapphire Sky Vault & Drifting Auroras */}
      <div className="cel-sky-base" />
      <div className="cel-aurora cel-aurora--left" />
      <div className="cel-aurora cel-aurora--right" />
      <div className="cel-horizon-glow" />

      {/* 2. Subtle Gold Constellation Filigree Lines */}
      <svg
        className="cel-constellations"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#F4D586" strokeWidth="0.8" strokeOpacity="0.22" fill="none">
          <polyline points="118,148 192,112 270,158 314,96" strokeDasharray="3 5" />
          <polyline points="1030,120 1110,92 1188,148 1272,118 1344,176" strokeDasharray="3 5" />
          <polyline points="94,420 166,374 236,412" strokeDasharray="2 5" />
          <polyline points="1184,398 1258,362 1338,408" strokeDasharray="2 5" />
        </g>
        <g fill="#FFF4C8" fillOpacity="0.72">
          <circle cx="118" cy="148" r="2.2" />
          <circle cx="192" cy="112" r="2.8" />
          <circle cx="270" cy="158" r="2" />
          <circle cx="314" cy="96" r="2.4" />
          <circle cx="1030" cy="120" r="2.2" />
          <circle cx="1110" cy="92" r="3" />
          <circle cx="1188" cy="148" r="2" />
          <circle cx="1272" cy="118" r="2.6" />
          <circle cx="1344" cy="176" r="2" />
          <circle cx="94" cy="420" r="1.9" />
          <circle cx="166" cy="374" r="2.3" />
          <circle cx="236" cy="412" r="1.9" />
          <circle cx="1184" cy="398" r="2" />
          <circle cx="1258" cy="362" r="2.4" />
          <circle cx="1338" cy="408" r="1.8" />
        </g>
      </svg>

      {/* 3. Delicate Rotating Celestial Astrolabe Rings */}
      <div className={`cel-astrolabe ${isReveal ? 'cel-astrolabe--reveal' : ''}`}>
        <svg viewBox="0 0 600 600" className="cel-astrolabe-svg">
          <defs>
            <linearGradient id="cel-ring-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF5D1" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#E5B95B" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#7EA8FF" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <g className="cel-astrolabe-spin-slow">
            <circle
              cx="300"
              cy="300"
              r="282"
              fill="none"
              stroke="url(#cel-ring-gold)"
              strokeWidth="0.9"
              strokeDasharray="6 10"
            />
            <circle
              cx="300"
              cy="300"
              r="242"
              fill="none"
              stroke="#F4D586"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <circle cx="300" cy="58" r="3" fill="#FFF3C8" fillOpacity="0.78" />
            <circle cx="542" cy="300" r="2.5" fill="#F4D586" fillOpacity="0.65" />
            <circle cx="300" cy="542" r="3" fill="#A9C8FF" fillOpacity="0.75" />
            <circle cx="58" cy="300" r="2.5" fill="#F4D586" fillOpacity="0.65" />
          </g>
          <g className="cel-astrolabe-spin-reverse">
            <circle
              cx="300"
              cy="300"
              r="198"
              fill="none"
              stroke="#F4D586"
              strokeOpacity="0.18"
              strokeWidth="0.85"
              strokeDasharray="2 7"
            />
            <path
              d="M300 72 L304 82 L314 86 L304 90 L300 100 L296 90 L286 86 L296 82 Z"
              fill="#FFE9A8"
              fillOpacity="0.58"
            />
          </g>
        </svg>
      </div>

      {/* 4. Luminous Pearl-Gold Moon */}
      <div className={`cel-moon-wrap ${isReveal ? 'cel-moon-wrap--reveal' : ''}`}>
        <div className="cel-moon-halo" />
        <svg viewBox="0 0 180 180" className="cel-moon-svg">
          <defs>
            <radialGradient id="cel-moon-body" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FFFDF5" />
              <stop offset="48%" stopColor="#F9E9BE" />
              <stop offset="84%" stopColor="#D7BC82" />
              <stop offset="100%" stopColor="#9C845B" />
            </radialGradient>
            <radialGradient id="cel-moon-crater" cx="45%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#8C7A63" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#8C7A63" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="90" cy="90" r="64" fill="url(#cel-moon-body)" />
          <circle cx="72" cy="70" r="18" fill="url(#cel-moon-crater)" />
          <circle cx="110" cy="96" r="22" fill="url(#cel-moon-crater)" />
          <circle cx="84" cy="116" r="13" fill="url(#cel-moon-crater)" />
          <circle cx="104" cy="64" r="10" fill="url(#cel-moon-crater)" />
          <circle
            cx="90"
            cy="90"
            r="64.5"
            fill="none"
            stroke="#FFF9E0"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* 5. Twinkling Starfield & 4-Point Starbursts */}
      <div className="cel-stars">
        {STARS.map((star) => (
          <span
            key={star.id}
            className="cel-star"
            style={{
              left: star.x,
              top: star.y,
              width: `${star.s}px`,
              height: `${star.s}px`,
              backgroundColor: star.c,
              boxShadow: `0 0 ${star.s * 4}px ${star.c}`,
              '--cel-d': star.d,
              '--cel-delay': star.delay,
            }}
          />
        ))}
        {STARBURSTS.map((burst) => (
          <svg
            key={burst.id}
            className="cel-starburst"
            viewBox="0 0 24 24"
            style={{
              left: burst.x,
              top: burst.y,
              width: `${burst.size}px`,
              height: `${burst.size}px`,
              '--cel-d': burst.duration,
              '--cel-delay': burst.delay,
            }}
          >
            <path
              d="M12 0 L13.8 9.2 L24 12 L13.8 14.8 L12 24 L10.2 14.8 L0 12 L10.2 9.2 Z"
              fill="#FFF4CE"
            />
          </svg>
        ))}
      </div>

      {/* 6. Shooting Star Streaks */}
      <span className="cel-shooting-star cel-shooting-star--1" />
      <span className="cel-shooting-star cel-shooting-star--2" />

      {/* 7. Reveal Stage Centerpiece: Boy on Left Holding Girl Lifted on His Hips (Legs Wrapped Around Waist) */}
      {isReveal && (
        <div className="cel-couple-stage">
          <div className="cel-couple-halo" />
          <svg
            viewBox="0 0 480 520"
            className="cel-couple-svg"
            preserveAspectRatio="xMidYMax meet"
          >
            <defs>
              <linearGradient id="cel-sil-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#081230" />
                <stop offset="50%" stopColor="#04091B" />
                <stop offset="100%" stopColor="#02040E" />
              </linearGradient>
              <linearGradient id="cel-shawl-fill" x1="0%" y1="0%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#050C22" stopOpacity="0.95" />
                <stop offset="52%" stopColor="#0B1942" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#1B3A82" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="cel-gold-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF6D2" stopOpacity="0.92" />
                <stop offset="48%" stopColor="#F2CB6B" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#94BAFF" stopOpacity="0.24" />
              </linearGradient>
              <linearGradient id="cel-leg-rim" x1="0%" y1="15%" x2="100%" y2="85%">
                <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.92" />
                <stop offset="60%" stopColor="#E6B95E" stopOpacity="0.54" />
                <stop offset="100%" stopColor="#E6B95E" stopOpacity="0.12" />
              </linearGradient>
              <radialGradient id="cel-kiss-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF4C8" stopOpacity="0.76" />
                <stop offset="38%" stopColor="#F4C76A" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#4A7BE0" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Grounded Moonlit Hill Mound directly beneath the boy's feet */}
            <path
              d="M28 506 Q130 468 202 470 Q282 472 390 506 L440 522 L0 522 Z"
              fill="url(#cel-sil-fill)"
            />
            <path
              d="M68 492 Q150 468 204 470 Q268 472 356 496"
              fill="none"
              stroke="url(#cel-gold-rim)"
              strokeWidth="1.2"
              strokeOpacity="0.5"
            />
            {/* Delicate grass blades on hill crest */}
            <g stroke="#04091B" strokeWidth="1.6" strokeLinecap="round" fill="none">
              <path d="M118 479 Q114 468 110 462" />
              <path d="M126 476 Q126 465 128 458" />
              <path d="M142 472 Q139 464 136 458" />
              <path d="M238 473 Q242 464 246 457" />
              <path d="M250 475 Q255 466 260 462" />
              <path d="M266 478 Q272 470 278 466" />
            </g>

            {/* Warm golden-pearl halo glowing softly behind the kiss */}
            <circle cx="204" cy="144" r="96" fill="url(#cel-kiss-glow)" />

            {/* Soft crescent astrolabe arc behind the couple */}
            <path
              d="M84 366 A150 150 0 0 1 334 150"
              fill="none"
              stroke="#F4D586"
              strokeOpacity="0.2"
              strokeWidth="1.15"
              strokeDasharray="3 6"
            />

            {/* Billowing celestial silk shawl / dupatta — graceful organic S-ribbon */}
            <g className="cel-couple-shawl">
              <path
                d="M236 184
                   C266 196, 294 214, 328 206
                   C358 198, 388 180, 420 190
                   C434 195, 444 202, 452 198
                   C436 212, 412 222, 384 226
                   C344 232, 304 242, 268 224
                   C250 214, 238 200, 230 190 Z"
                fill="url(#cel-shawl-fill)"
              />
              <path
                d="M240 192
                   C274 216, 312 246, 356 248
                   C386 249, 416 242, 442 252
                   C412 264, 376 266, 342 258
                   C302 248, 266 226, 234 200 Z"
                fill="url(#cel-shawl-fill)"
                opacity="0.65"
              />
              <path
                d="M236 184 C266 196, 294 214, 328 206 C358 198, 388 180, 420 190"
                fill="none"
                stroke="url(#cel-gold-rim)"
                strokeWidth="1.05"
                strokeOpacity="0.7"
              />
            </g>

            {/* Long silky windswept hair — smooth flowing waves */}
            <g className="cel-couple-hair">
              <path
                d="M232 104
                   C254 110, 274 128, 302 126
                   C324 124, 344 114, 366 122
                   C346 130, 326 138, 302 138
                   C282 138, 264 130, 248 128
                   C268 144, 294 156, 330 152
                   C344 150, 356 146, 366 150
                   C344 162, 314 168, 286 164
                   C264 161, 248 150, 234 136 Z"
                fill="url(#cel-sil-fill)"
              />
              <path
                d="M238 146 C262 162, 286 178, 322 182 C298 188, 272 182, 244 166 Z"
                fill="url(#cel-sil-fill)"
                opacity="0.88"
              />
              <path
                d="M232 106 C256 114, 278 129, 306 127 C326 126, 346 118, 364 122"
                fill="none"
                stroke="#FFE9A8"
                strokeOpacity="0.45"
                strokeWidth="0.95"
              />
            </g>

            {/* Gently fluttering curved romantic dress hem trailing right behind her hips */}
            <path
              className="cel-couple-skirt"
              d="M234 252
                 C260 258, 284 274, 312 288
                 C320 292, 326 296, 328 302
                 C318 306, 310 310, 302 318
                 C294 326, 284 324, 276 330
                 C268 336, 258 334, 250 326
                 C240 316, 232 296, 224 278 Z"
              fill="url(#cel-sil-fill)"
              opacity="0.95"
            />
            <path
              d="M234 252 C260 258, 284 274, 312 288 C320 292, 326 296, 328 302"
              fill="none"
              stroke="url(#cel-gold-rim)"
              strokeWidth="1.05"
              strokeOpacity="0.62"
            />

            {/* BOY (LEFT) — Natural romantic posture, leaning slightly in, grounded on hill */}
            <g className="cel-boy">
              {/* Sculpted head with textured hair crown, forehead, nose, lips & chin */}
              <path
                d="M156 150
                   C153 139, 148 131, 144 124
                   C138 114, 138 100, 144 91
                   C148 85, 155 81, 162 80
                   C165 77, 171 76, 176 81
                   C182 80, 187 84, 188 90
                   C192 93, 193 99, 191 104
                   C194 109, 198 114, 199 116
                   C199 118, 197 119, 195 120
                   C197 122, 197 125, 195 127
                   C196 130, 194 133, 190 134
                   C186 136, 183 136, 179 134
                   C178 140, 177 146, 178 152 Z"
                fill="url(#cel-sil-fill)"
              />
              {/* Boy torso & naturally shaped standing legs (front knee slightly bent forward, grounded shoes on hill) */}
              <path
                d="M156 148
                   C145 156, 135 170, 133 190
                   C131 214, 135 238, 139 266
                   C143 292, 145 316, 144 342
                   C143 372, 144 402, 144 434
                   C144 452, 141 464, 139 474
                   L127 480
                   C125 483, 128 486, 136 486
                   L161 484
                   C163 480, 162 474, 159 469
                   C161 446, 164 416, 166 386
                   C168 364, 170 348, 173 336
                   C177 354, 181 376, 184 402
                   C186 428, 186 452, 185 470
                   L188 479
                   C190 484, 193 486, 200 486
                   L221 484
                   C224 481, 222 477, 214 474
                   L205 468
                   C206 440, 207 404, 205 370
                   C203 332, 203 294, 198 258
                   C194 230, 194 198, 192 174
                   C190 160, 184 152, 178 148 Z"
                fill="url(#cel-sil-fill)"
              />
              {/* Soft golden moonlight rim along boy's hair, nose & back shoulder */}
              <path
                d="M144 91 C148 85, 155 81, 162 80 C165 77, 174 77, 182 83 C188 88, 193 102, 199 116"
                fill="none"
                stroke="url(#cel-gold-rim)"
                strokeWidth="1.25"
                strokeOpacity="0.82"
              />
              <path
                d="M156 148 C145 156, 135 170, 133 190 C131 214, 135 238, 139 266"
                fill="none"
                stroke="url(#cel-gold-rim)"
                strokeWidth="1"
                strokeOpacity="0.5"
              />
            </g>

            {/* GIRL (RIGHT) — Lifted high in his arms, lips kissing, BOTH legs wrapped naturally around his waist/hips */}
            <g className="cel-girl">
              {/* Girl sculpted head & delicate neck */}
              <path
                d="M226 154
                   C223 145, 217 139, 210 135
                   C205 135, 201 132, 198 128
                   C196 125, 196 121, 198 119
                   C196 117, 196 114, 199 112
                   C200 107, 201 103, 203 99
                   C202 91, 206 83, 214 79
                   C224 75, 234 80, 240 90
                   C245 99, 246 112, 244 126
                   C242 140, 237 150, 232 158 Z"
                fill="url(#cel-sil-fill)"
              />
              {/* Girl graceful arm curving around his neck */}
              <path
                d="M218 166
                   C204 159, 192 150, 178 144
                   C166 139, 152 136, 145 141
                   C140 144, 139 151, 144 155
                   C149 159, 158 156, 166 154
                   C176 156, 188 166, 202 180 Z"
                fill="url(#cel-sil-fill)"
              />
              {/* Girl slim curved torso & arched back */}
              <path
                d="M228 156
                   C235 168, 238 184, 236 202
                   C234 220, 239 238, 245 254
                   C248 264, 241 278, 224 282
                   C206 286, 192 276, 190 256
                   C188 238, 194 214, 198 194
                   C202 176, 210 162, 218 156 Z"
                fill="url(#cel-sil-fill)"
              />
              {/* Girl head & back golden rim highlight */}
              <path
                d="M199 112 C201 101, 204 83, 214 79 C224 75, 234 80, 240 90 C245 99, 246 112, 244 126"
                fill="none"
                stroke="url(#cel-gold-rim)"
                strokeWidth="1.25"
                strokeOpacity="0.88"
              />
              <path
                d="M235 168 C238 184, 236 202, 236 220 C237 234, 242 246, 245 254"
                fill="none"
                stroke="url(#cel-gold-rim)"
                strokeWidth="1.05"
                strokeOpacity="0.62"
              />

              {/* ★ SECOND (FAR) LEG hooked softly behind/beneath his right thigh for natural depth ★ */}
              <path
                d="M214 278
                   C228 290, 242 308, 248 326
                   C252 338, 250 348, 257 354
                   C260 356, 258 361, 251 360
                   C243 359, 237 350, 234 340
                   C228 322, 216 306, 202 294 Z"
                fill="url(#cel-sil-fill)"
                opacity="0.94"
              />
              <path
                d="M226 294 C236 308, 244 324, 248 340 C250 348, 254 353, 256 357"
                fill="none"
                stroke="url(#cel-leg-rim)"
                strokeWidth="1"
                strokeOpacity="0.52"
                strokeLinecap="round"
              />

              {/* ★ PRIMARY WRAPPED LEG: Rounded thigh hugging LEFT across boy's waist/hips, bent knee clearly past his left hip, tapered calf & pointed bare foot curving back ★ */}
              <path
                d="M232 248
                   C208 238, 174 234, 138 240
                   C114 244, 102 252, 102 264
                   C102 276, 114 288, 126 302
                   C136 312, 144 324, 146 336
                   C140 346, 130 355, 118 360
                   C114 362, 114 367, 120 368
                   C128 370, 140 366, 152 355
                   C160 348, 163 338, 162 328
                   C160 314, 150 300, 139 288
                   C131 278, 126 271, 129 266
                   C133 260, 148 261, 170 264
                   C192 268, 214 276, 232 278
                   C245 278, 249 258, 232 248 Z"
                fill="url(#cel-sil-fill)"
              />
              {/* Crisp luminous golden rim light separating her wrapped thigh, bent knee, calf, and pointed bare foot */}
              <path
                d="M232 248
                   C208 238, 174 234, 138 240
                   C114 244, 102 252, 102 264
                   C102 276, 114 288, 126 302
                   C136 312, 144 324, 146 336
                   C140 346, 130 355, 118 360"
                fill="none"
                stroke="url(#cel-leg-rim)"
                strokeWidth="1.55"
                strokeLinecap="round"
              />
              <path
                d="M129 266 C133 260, 148 261, 170 264 C192 268, 214 276, 232 278"
                fill="none"
                stroke="url(#cel-leg-rim)"
                strokeWidth="1.05"
                strokeOpacity="0.62"
                strokeLinecap="round"
              />

              {/* Boy's supporting forearm & hand cradling securely under her hip/thigh */}
              <path
                d="M152 206
                   C160 222, 174 240, 194 254
                   C206 262, 218 266, 224 272
                   C220 280, 208 283, 194 280
                   C170 274, 148 258, 140 234 Z"
                fill="url(#cel-sil-fill)"
              />
              <path
                d="M192 254 C206 262, 218 266, 224 272 C220 280, 208 283, 194 280"
                fill="none"
                stroke="url(#cel-gold-rim)"
                strokeWidth="1.1"
                strokeOpacity="0.66"
                strokeLinecap="round"
              />
            </g>

            {/* Tender golden spark glint right between their lips */}
            <path
              className="cel-kiss-spark"
              d="M197 109 L198.2 114.2 L203 116 L198.2 117.8 L197 123 L195.8 117.8 L191 116 L195.8 114.2 Z"
              fill="#FFF8DC"
              opacity="0.86"
            />
          </svg>
        </div>
      )}

      {/* 8. Layered Sapphire Clouds, Distant Ridges & Moonlit Grass Crest */}
      <svg
        className="cel-horizon-hills"
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="cel-cloud-far" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E3B7D" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#091536" stopOpacity="0.86" />
          </linearGradient>
          <linearGradient id="cel-hill-mid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#102555" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#050C22" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="cel-hill-near" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06102A" />
            <stop offset="100%" stopColor="#020512" />
          </linearGradient>
          <linearGradient id="cel-ridge-rim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D98EE" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#F4D586" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#6D98EE" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Distant cloud puffs */}
        <path
          className="cel-cloud-drift"
          d="M-60 156 Q80 86 210 132 Q320 66 470 118 Q600 84 740 128 Q890 62 1060 116 Q1210 78 1340 122 Q1420 96 1500 138 L1500 280 L-60 280 Z"
          fill="url(#cel-cloud-far)"
        />
        {/* Mid mountain silhouettes */}
        <path
          d="M0 198 Q180 128 360 176 Q540 116 720 162 Q920 104 1140 168 Q1310 136 1440 178 L1440 280 L0 280 Z"
          fill="url(#cel-hill-mid)"
        />
        {/* Foreground velvet ridge supporting the couple */}
        <path
          d="M0 242 Q320 204 600 196 Q720 192 840 196 Q1120 204 1440 242 L1440 280 L0 280 Z"
          fill="url(#cel-hill-near)"
        />
        <path
          d="M0 242 Q320 204 600 196 Q720 192 840 196 Q1120 204 1440 242"
          fill="none"
          stroke="url(#cel-ridge-rim)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Subtle golden-sapphire bottom vignette for crisp dock readability */}
      <div className="cel-bottom-vignette" />
    </div>
  );
}
