import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import PBHeartLogo from '../PBHeartLogo.tsx';
import twilightCometBackdrop from '../../assets/images/twilight_comet_reveal.jpg';
import { buildShuffledWishes } from '../../utils/wishOrder.ts';
import './BirthdayReveal.css';

/* Exact preserved target date (3 February 2027, 12:00 AM IST) */
const TARGET_TIME = Date.parse('2027-02-02T18:30:00Z');

const MS_SECOND = 1000;
const MS_MINUTE = 60 * MS_SECOND;
const MS_HOUR = 60 * MS_MINUTE;
const MS_DAY = 24 * MS_HOUR;
const MS_YEAR = 365 * MS_DAY;

/* Pure love heart emojis only (preserved verbatim) */
const WISH_LOVE_EMOJIS = ['💖', '💞', '💝', '💗', '💓', '💕', '💘', '❤️'];

function pickNextWishLoveEmoji(previousDisplayed, previousForWish) {
  const fresh = WISH_LOVE_EMOJIS.filter(
    (emoji) => emoji !== previousDisplayed && emoji !== previousForWish
  );
  const pool =
    fresh.length > 0
      ? fresh
      : WISH_LOVE_EMOJIS.filter((emoji) => emoji !== previousDisplayed);
  return pool[Math.floor(Math.random() * pool.length)];
}

/* Aurora Cyan, Comet Pink, Sunrise Gold, Nebula Lavender & Crimson Ribbon hue palette */
const WISH_ACCENT_HUES = [196, 326, 36, 272, 186, 344, 212, 28, 304, 198];

/* Circular Progress Ring Geometry */
const RING_SIZE = 128;
const RING_CENTER = RING_SIZE / 2;
const RING_RADIUS = 51;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const TICK_RADIUS = 59.5;
const TICK_CIRCUMFERENCE = 2 * Math.PI * TICK_RADIUS;

/**
 * Computes consistent remaining progress fractions (0..1) for all four countdown units.
 * All rings drain smoothly clockwise back toward 12 o'clock as remaining time decreases.
 *
 * @param {number} remainingMs
 */
function computeRingFractions(remainingMs) {
  if (remainingMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.min(1, remainingMs / MS_YEAR),
    hours: (remainingMs % MS_DAY) / MS_DAY,
    minutes: (remainingMs % MS_HOUR) / MS_HOUR,
    seconds: (remainingMs % MS_MINUTE) / MS_MINUTE,
  };
}

/**
 * Updates an SVG progress ring arc and its glowing comet-pearl tip beacon directly.
 *
 * @param {SVGCircleElement | null} arcEl
 * @param {SVGCircleElement | null} glowEl
 * @param {SVGCircleElement | null} tipEl
 * @param {number} rawFraction
 */
function applyRingVisual(arcEl, glowEl, tipEl, rawFraction) {
  const f = Math.max(0, Math.min(1, rawFraction));
  const offset = RING_CIRCUMFERENCE * (1 - f);
  const angle = -Math.PI / 2 + f * 2 * Math.PI;
  const cx = RING_CENTER + RING_RADIUS * Math.cos(angle);
  const cy = RING_CENTER + RING_RADIUS * Math.sin(angle);
  const showTip = f > 0.002 ? '1' : '0';

  if (arcEl) {
    arcEl.style.strokeDashoffset = offset.toFixed(3);
  }
  if (glowEl) {
    glowEl.setAttribute('cx', cx.toFixed(2));
    glowEl.setAttribute('cy', cy.toFixed(2));
    glowEl.style.opacity = showTip;
  }
  if (tipEl) {
    tipEl.setAttribute('cx', cx.toFixed(2));
    tipEl.setAttribute('cy', cy.toFixed(2));
    tipEl.style.opacity = showTip;
  }
}

/**
 * Preserved Dual Heartbeat ECG wing accent (harmoniously styled with twilight comet hues).
 * @param {{ side: 'left' | 'right' }} props
 */
function HeartbeatAccent({ side }) {
  const heartWaveform =
    'M0 22H8C4 16 7.5 9 14.5 9C18.5 9 21.5 11.5 22 15.5C22.5 11.5 25.5 9 29.5 9C36.5 9 40 16 36 22C32.5 27.5 25.5 33 22 36C18.5 33 11.5 27.5 8 22M36 22H44';
  return (
    <span className={`ms-reveal-heartbeat ms-reveal-heartbeat--${side}`} aria-hidden="true">
      <span className="ms-reveal-heartbeat-wing ms-reveal-heartbeat-wing--outer">
        <span className="ms-reveal-heartbeat-wing-base" />
        <span className="ms-reveal-heartbeat-wing-pulse" />
      </span>
      <svg
        className="ms-reveal-heartbeat-heart"
        viewBox="0 0 44 44"
        preserveAspectRatio="xMidYMid meet"
      >
        <path className="ms-reveal-heartbeat-wave" d={heartWaveform} pathLength="100" />
        <path className="ms-reveal-heartbeat-trace" d={heartWaveform} pathLength="100" />
      </svg>
      <span className="ms-reveal-heartbeat-wing ms-reveal-heartbeat-wing--inner">
        <span className="ms-reveal-heartbeat-wing-base" />
        <span className="ms-reveal-heartbeat-wing-pulse" />
      </span>
    </span>
  );
}

/**
 * Minimal directional chevron icon for wish carousel controls.
 * @param {{ direction: 'prev' | 'next' }} props
 */
function ChevronIcon({ direction }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="tc-arrow-icon"
    >
      {direction === 'prev' ? (
        <polyline points="15 18 9 12 15 6" />
      ) : (
        <polyline points="9 18 15 12 9 6" />
      )}
    </svg>
  );
}

/**
 * Renders text with its trailing emoji isolated in a normal-style span so
 * wide letter-spacing never stretches the emoji glyph.
 *
 * @param {string} text
 */
function renderWithTrailingEmoji(text) {
  const match = text.match(
    /^(.*?)(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)$/u
  );
  if (!match) return text;
  return (
    <>
      {match[1]}
      <span className="tc-title-emoji">{match[2]}</span>
    </>
  );
}

/**
 * Precision Astronomical Circular Progress Dial for a single countdown unit.
 * Smooth 60fps SVG stroke animation is driven directly via refs synced to TARGET_TIME.
 *
 * @param {{
 *   unitKey: 'days' | 'hours' | 'minutes' | 'seconds',
 *   label: string,
 *   value: number,
 *   initialFraction: number,
 *   gradientId: string,
 *   tickCount: number,
 *   registerRefs: (key: 'days' | 'hours' | 'minutes' | 'seconds', refs: object | null) => void,
 * }} props
 */
function CountdownDial({
  unitKey,
  label,
  value,
  initialFraction,
  gradientId,
  tickCount,
  registerRefs,
}) {
  const arcRef = useRef(null);
  const glowRef = useRef(null);
  const tipRef = useRef(null);

  useEffect(() => {
    registerRefs(unitKey, {
      arc: arcRef.current,
      glow: glowRef.current,
      tip: tipRef.current,
    });
    return () => registerRefs(unitKey, null);
  }, [unitKey, registerRefs]);

  const formatted = String(value).padStart(2, '0');
  const clampedInitial = Math.max(0, Math.min(1, initialFraction));
  const initialOffset = RING_CIRCUMFERENCE * (1 - clampedInitial);
  const initialAngle = -Math.PI / 2 + clampedInitial * 2 * Math.PI;
  const initialTipX = RING_CENTER + RING_RADIUS * Math.cos(initialAngle);
  const initialTipY = RING_CENTER + RING_RADIUS * Math.sin(initialAngle);

  /* Crisp tick interval around outer astronomical track */
  const tickStep = TICK_CIRCUMFERENCE / tickCount;
  const tickStroke = 1.25;
  const tickGap = Math.max(1, tickStep - tickStroke);

  return (
    <article
      className={`tc-dial tc-dial--${unitKey}`}
      aria-label={`${value} ${label.toLowerCase()}`}
    >
      <div className="tc-dial-ring-wrap">
        <svg
          viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
          className="tc-ring-svg"
          aria-hidden="true"
        >
          {/* Outer celestial dial ticks */}
          <circle
            cx={RING_CENTER}
            cy={RING_CENTER}
            r={TICK_RADIUS}
            fill="none"
            className="tc-ring-ticks"
            strokeDasharray={`${tickStroke} ${tickGap}`}
            transform={`rotate(-90 ${RING_CENTER} ${RING_CENTER})`}
          />

          {/* Subtle frosted circular base track */}
          <circle
            cx={RING_CENTER}
            cy={RING_CENTER}
            r={RING_RADIUS}
            fill="none"
            className="tc-ring-track"
          />

          {/* Inner delicate orbital halo */}
          <circle
            cx={RING_CENTER}
            cy={RING_CENTER}
            r={RING_RADIUS - 6.8}
            fill="none"
            className="tc-ring-inner-halo"
          />

          {/* Active smooth remaining-progress stroke arc */}
          <circle
            ref={arcRef}
            cx={RING_CENTER}
            cy={RING_CENTER}
            r={RING_RADIUS}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={initialOffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${RING_CENTER} ${RING_CENTER})`}
            className="tc-ring-arc"
          />

          {/* Soft comet-pearl halo traveling at active arc tip */}
          <circle
            ref={glowRef}
            cx={initialTipX}
            cy={initialTipY}
            r="6.2"
            className="tc-ring-tip-glow"
            style={{ opacity: clampedInitial > 0.002 ? 1 : 0 }}
          />

          {/* Bright starlight pearl tip marker */}
          <circle
            ref={tipRef}
            cx={initialTipX}
            cy={initialTipY}
            r="2.9"
            className="tc-ring-tip-core"
            style={{ opacity: clampedInitial > 0.002 ? 1 : 0 }}
          />
        </svg>

        {/* Translucent midnight glass center disc with prominent numerals */}
        <div className="tc-dial-core">
          <span
            className={`tc-dial-number ${formatted.length >= 3 ? 'tc-dial-number--wide' : ''}`}
            key={`${unitKey}-${formatted}`}
          >
            {formatted}
          </span>
          <span className="tc-dial-label">{label}</span>
        </div>
      </div>
    </article>
  );
}

/**
 * Twilight Comet Observatory — Complete Visual Redesign of the Birthday Reveal Screen.
 * Preserves target date, countdown math, wish order/texts/timing/word-by-word animation,
 * and both ECG/heartbeat animations. Zero silhouettes.
 *
 * @param {object} [props]
 * @param {string} [props.sealMonogram]
 * @param {string} [props.sealLabel]
 * @param {string} [props.headingEmoji]
 */
export default function BirthdayReveal({
  sealMonogram = 'PB',
  sealLabel = 'I LOVE YOU DI EN ALAGU THANGAME',
  headingEmoji = '😘',
} = {}) {
  const [remaining, setRemaining] = useState(() => Math.max(0, TARGET_TIME - Date.now()));
  const [wishes] = useState(() => buildShuffledWishes());
  const [messageIndex, setMessageIndex] = useState(0);
  const [activeWishEmoji, setActiveWishEmoji] = useState(
    () => WISH_LOVE_EMOJIS[Math.floor(Math.random() * WISH_LOVE_EMOJIS.length)]
  );
  const [messageVisible, setMessageVisible] = useState(true);

  const messageIndexRef = useRef(0);
  const activeWishEmojiRef = useRef(activeWishEmoji);
  const lastEmojiByWishRef = useRef(new Map([[0, activeWishEmoji]]));
  const messageRowRef = useRef(null);
  const messageTextRef = useRef(null);
  const switchTimeoutRef = useRef(null);
  const rotationRef = useRef(null);
  const ringRefsMap = useRef({});
  const lastSecondRef = useRef(Math.floor(Math.max(0, TARGET_TIME - Date.now()) / 1000));

  const registerRingRefs = useCallback((unitKey, refs) => {
    if (refs) {
      ringRefsMap.current[unitKey] = refs;
    } else {
      delete ringRefsMap.current[unitKey];
    }
  }, []);

  /* Synchronous 60fps ring animation + exact second-boundary countdown updates */
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const syncVisuals = (nowRemaining) => {
      const fractions = computeRingFractions(nowRemaining);
      const map = ringRefsMap.current;
      (['days', 'hours', 'minutes', 'seconds']).forEach((key) => {
        const entry = map[key];
        if (entry) {
          applyRingVisual(entry.arc, entry.glow, entry.tip, fractions[key]);
        }
      });
    };

    const initialRemaining = Math.max(0, TARGET_TIME - Date.now());
    syncVisuals(initialRemaining);

    if (prefersReducedMotion) {
      const timer = window.setInterval(() => {
        const nextRemaining = Math.max(0, TARGET_TIME - Date.now());
        setRemaining(nextRemaining);
        syncVisuals(nextRemaining);
      }, 1000);
      return () => window.clearInterval(timer);
    }

    let rafId = 0;
    const tick = () => {
      const nextRemaining = Math.max(0, TARGET_TIME - Date.now());
      const nextSecond = Math.floor(nextRemaining / 1000);
      if (nextSecond !== lastSecondRef.current) {
        lastSecondRef.current = nextSecond;
        setRemaining(nextRemaining);
      }
      syncVisuals(nextRemaining);
      if (nextRemaining > 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  /* Preserved wish stepping & rotation timing (360ms swap, 4500ms interval) */
  const stepWish = useCallback(
    (delta) => {
      if (switchTimeoutRef.current) {
        window.clearTimeout(switchTimeoutRef.current);
      }
      setMessageVisible(false);
      switchTimeoutRef.current = window.setTimeout(() => {
        const nextIndex = (messageIndexRef.current + delta + wishes.length) % wishes.length;
        const nextEmoji = pickNextWishLoveEmoji(
          activeWishEmojiRef.current,
          lastEmojiByWishRef.current.get(nextIndex)
        );
        lastEmojiByWishRef.current.set(nextIndex, nextEmoji);
        activeWishEmojiRef.current = nextEmoji;
        messageIndexRef.current = nextIndex;
        setActiveWishEmoji(nextEmoji);
        setMessageIndex(nextIndex);
        setMessageVisible(true);
      }, 360);
    },
    [wishes.length]
  );

  const resetAutoRotation = useCallback(() => {
    if (rotationRef.current) {
      window.clearInterval(rotationRef.current);
    }
    rotationRef.current = window.setInterval(() => {
      stepWish(1);
    }, 4500);
  }, [stepWish]);

  useEffect(() => {
    resetAutoRotation();
    return () => {
      if (rotationRef.current) {
        window.clearInterval(rotationRef.current);
      }
      if (switchTimeoutRef.current) {
        window.clearTimeout(switchTimeoutRef.current);
      }
    };
  }, [resetAutoRotation]);

  const handleStepWish = (delta) => {
    stepWish(delta);
    resetAutoRotation();
  };

  /* Preserved dynamic ECG heartbeat line alignment */
  useEffect(() => {
    const row = messageRowRef.current;
    const message = messageTextRef.current;
    if (!row || !message || typeof ResizeObserver === 'undefined') return undefined;

    const alignHeartbeats = () => {
      const range = document.createRange();
      range.selectNodeContents(message);
      const fragments = [...range.getClientRects()].filter(
        (rect) => rect.width > 0 && rect.height > 0
      );
      const lines = new Map();
      fragments.forEach((rect) => {
        const lineTop = Math.round(rect.top);
        const line = lines.get(lineTop) ?? { left: rect.left, right: rect.right };
        line.left = Math.min(line.left, rect.left);
        line.right = Math.max(line.right, rect.right);
        lines.set(lineTop, line);
      });
      if (lines.size < 2) {
        row.classList.remove('is-multiline-wish');
        row.style.setProperty('--wish-line-inset', '0px');
        return;
      }
      const widestLine = Math.max(...[...lines.values()].map((line) => line.right - line.left));
      const unusedSideSpace = Math.max(0, (message.getBoundingClientRect().width - widestLine) / 2);
      row.style.setProperty('--wish-line-inset', `${unusedSideSpace}px`);
      row.classList.add('is-multiline-wish');
    };

    let frame = window.requestAnimationFrame(alignHeartbeats);
    const observer = new ResizeObserver(() => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(alignHeartbeats);
    });
    observer.observe(row);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [messageIndex]);

  /* Exact preserved countdown calculations */
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const initialFractions = computeRingFractions(remaining);

  const dialConfigs = [
    {
      unitKey: 'days',
      label: 'DAYS',
      value: days,
      initialFraction: initialFractions.days,
      gradientId: 'tc-arc-days',
      tickCount: 36,
    },
    {
      unitKey: 'hours',
      label: 'HOURS',
      value: hours,
      initialFraction: initialFractions.hours,
      gradientId: 'tc-arc-hours',
      tickCount: 24,
    },
    {
      unitKey: 'minutes',
      label: 'MINUTES',
      value: minutes,
      initialFraction: initialFractions.minutes,
      gradientId: 'tc-arc-minutes',
      tickCount: 60,
    },
    {
      unitKey: 'seconds',
      label: 'SECONDS',
      value: seconds,
      initialFraction: initialFractions.seconds,
      gradientId: 'tc-arc-seconds',
      tickCount: 60,
    },
  ];

  const wishWords = wishes[messageIndex].split(' ');
  const activeHue = WISH_ACCENT_HUES[messageIndex % WISH_ACCENT_HUES.length];

  return (
    <>
      {/* Shared twilight comet gradients for all four circular progress rings */}
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute', pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="tc-arc-days" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF5DF" />
            <stop offset="45%" stopColor="#FFD28A" />
            <stop offset="100%" stopColor="#FF8599" />
          </linearGradient>
          <linearGradient id="tc-arc-hours" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6FBFF" />
            <stop offset="48%" stopColor="#65D6FF" />
            <stop offset="100%" stopColor="#5D87FF" />
          </linearGradient>
          <linearGradient id="tc-arc-minutes" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCEBFF" />
            <stop offset="48%" stopColor="#D687FF" />
            <stop offset="100%" stopColor="#FF7CC8" />
          </linearGradient>
          <linearGradient id="tc-arc-seconds" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF9F0" />
            <stop offset="46%" stopColor="#FF9AD5" />
            <stop offset="100%" stopColor="#72E6FF" />
          </linearGradient>
        </defs>
      </svg>

      {/* Full-Screen Responsive Twilight Comet Background Artwork (Couple Intact & Unobstructed) */}
      <div className="tc-backdrop" aria-hidden="true">
        <img
          src={twilightCometBackdrop}
          alt=""
          className="tc-backdrop-img"
          decoding="async"
          fetchPriority="high"
        />
        <div className="tc-backdrop-scrim" />
        <div className="tc-backdrop-vignette" />
      </div>

      <section
        className="ms-reveal-stage tc-stage"
        aria-label="Midnight Surprise Birthday Countdown"
      >
        {/* Plain Floating Header — Monogram, Love Text & "You Are" Text */}
        <header className="tc-header">
          <span className="tc-badge-monogram" aria-hidden="true">
            {sealMonogram === 'PB' ? (
              <PBHeartLogo
                className="tc-pb-logo"
                primaryColor="#FFF9F2"
                accentColor="#FF7A94"
              />
            ) : (
              sealMonogram
            )}
          </span>

          <p className="tc-dedication">
            {sealLabel.includes('...') ? (
              <>
                {sealLabel.slice(0, sealLabel.indexOf('...'))}
                <span className="tc-tight-tail">
                  {renderWithTrailingEmoji(
                    sealLabel.slice(sealLabel.indexOf('...')).replace(/\s+/g, '')
                  )}
                </span>
              </>
            ) : (
              renderWithTrailingEmoji(sealLabel)
            )}
          </p>

          <h1 className="tc-title">
            You are the happiness of my life alage and also your are the one who gave me that
            ma before you my life was hellish then my angel came into my life then suddenly its
            turned into a paradise{' '}
            <span className="tc-title-accent-wrap">
              <span className="tc-title-accent">
                alage...now my life is yours then yours is mine alage...
              </span>
              <span className="tc-title-emoji">{headingEmoji}</span>
            </span>
          </h1>
        </header>

        {/* Sleek Floating Twilight Comet Glass Observatory Dock */}
        <div className="tc-dock" role="region" aria-label="Birthday countdown">
          {/* Luminous Comet Ribbon Top Hairline */}
          <span className="tc-dock-shimmer" aria-hidden="true" />

          {/* Wish Rotation Bar with Preserved Dual Heartbeat ECG Animations */}
          <div className="tc-wish-bar">
            <button
              type="button"
              onClick={() => handleStepWish(-1)}
              aria-label="Previous wish"
              title="Previous wish"
              className="tc-nav-btn"
            >
              <ChevronIcon direction="prev" />
            </button>

            <div
              ref={messageRowRef}
              className="ms-reveal-message-row tc-wish-bay"
              style={{
                '--p6-wish-hue': `${activeHue}`,
                '--p6-wish-accent': `hsl(${activeHue} 92% 80%)`,
                '--p6-wish-glow': `hsla(${activeHue}, 95%, 72%, 0.56)`,
              }}
            >
              <HeartbeatAccent side="left" />
              <p
                ref={messageTextRef}
                key={messageIndex}
                className={`ms-reveal-message tc-wish-text ${messageVisible ? 'is-visible' : ''}`}
                aria-live="polite"
              >
                “
                {wishWords.map((word, wordIdx) => (
                  <Fragment key={`${messageIndex}-${wordIdx}`}>
                    <span
                      className="p6-wish-word"
                      style={{ animationDelay: `${wordIdx * 36}ms` }}
                    >
                      {word}
                    </span>{' '}
                  </Fragment>
                ))}
                <span
                  className="ms-reveal-message-emoji p6-wish-word"
                  style={{ animationDelay: `${wishWords.length * 36}ms` }}
                  aria-hidden="true"
                >
                  {activeWishEmoji}
                </span>
                ”
              </p>
              <HeartbeatAccent side="right" />
            </div>

            <button
              type="button"
              onClick={() => handleStepWish(1)}
              aria-label="Next wish"
              title="Next wish"
              className="tc-nav-btn"
            >
              <ChevronIcon direction="next" />
            </button>
          </div>

          {/* 4 Animated Circular Progress Countdown Dials */}
          <div className="tc-dials-row" aria-label="Time remaining">
            {dialConfigs.map((cfg, idx) => (
              <Fragment key={cfg.unitKey}>
                <CountdownDial
                  unitKey={cfg.unitKey}
                  label={cfg.label}
                  value={cfg.value}
                  initialFraction={cfg.initialFraction}
                  gradientId={cfg.gradientId}
                  tickCount={cfg.tickCount}
                  registerRefs={registerRingRefs}
                />
                {idx < dialConfigs.length - 1 && (
                  <span className="tc-dial-separator" aria-hidden="true">
                    <span className="tc-sep-dot" />
                  </span>
                )}
              </Fragment>
            ))}
          </div>

          {/* Minimal Starlight Target Date Rule */}
          <p className="tc-target-date">
            <span className="tc-date-star" aria-hidden="true">✦</span>
            <span>3 February 2027</span>
            <span className="tc-date-dot" aria-hidden="true">·</span>
            <span>12:00 AM</span>
            <span className="tc-date-star" aria-hidden="true">✦</span>
          </p>
        </div>
      </section>
    </>
  );
}
