import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import PBHeartLogo from '../PBHeartLogo.tsx';
import RomanticSilhouettes from '../RomanticSilhouettes.tsx';
import midnightLandscapeBackdrop from '../../assets/images/emerald_couple_closeup_landscape.jpg';
import midnightPortraitBackdrop from '../../assets/images/emerald_couple_fulllegs_portrait.jpg';
import ambientLandscapeBg from '../../assets/images/emerald_bg_landscape.jpg';
import ambientPortraitBg from '../../assets/images/emerald_bg_portrait.jpg';
import { buildShuffledWishes } from '../../utils/wishOrder.ts';
import {
  computeCountdownUnits,
  computeRingFractions,
  getRemainingMs,
} from '../../utils/countdown.ts';
import './BirthdayReveal.css';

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

/* Emerald Velvet palette: Aurora Mint, Jade Teal, Seafoam Pearl & Champagne Gold hues */
const WISH_ACCENT_HUES = [162, 152, 44, 174, 166, 146, 48, 178, 158, 168];

/* Ambient romantic bokeh orbs & twinkling stars filling the sides around the moon */
const AMBIENT_BOKEH = [
  { id: 1, left: '6%', top: '24%', size: 84, color: 'rgba(72, 224, 189, 0.16)', delay: '0s', duration: '11s' },
  { id: 2, left: '15%', top: '62%', size: 112, color: 'rgba(242, 202, 116, 0.13)', delay: '-3s', duration: '13s' },
  { id: 3, left: '24%', top: '38%', size: 58, color: 'rgba(156, 250, 226, 0.14)', delay: '-6s', duration: '10s' },
  { id: 4, left: '84%', top: '22%', size: 96, color: 'rgba(56, 208, 172, 0.16)', delay: '-2s', duration: '12s' },
  { id: 5, left: '76%', top: '58%', size: 118, color: 'rgba(245, 212, 134, 0.13)', delay: '-5s', duration: '14s' },
  { id: 6, left: '91%', top: '44%', size: 64, color: 'rgba(182, 252, 234, 0.15)', delay: '-8s', duration: '9.5s' },
  { id: 7, left: '11%', top: '45%', size: 42, color: 'rgba(246, 216, 142, 0.16)', delay: '-1s', duration: '8.5s' },
  { id: 8, left: '88%', top: '69%', size: 72, color: 'rgba(42, 198, 162, 0.15)', delay: '-4s', duration: '11.5s' },
];

const AMBIENT_STARS = [
  { id: 1, left: '4%', top: '16%', size: 2.2, delay: '0.2s', duration: '3.6s' },
  { id: 2, left: '11%', top: '20%', size: 1.6, delay: '1.1s', duration: '4.4s' },
  { id: 3, left: '18%', top: '12%', size: 2.4, delay: '0.6s', duration: '3.9s' },
  { id: 4, left: '25%', top: '28%', size: 1.8, delay: '2.0s', duration: '4.8s' },
  { id: 5, left: '9%', top: '38%', size: 2.0, delay: '1.5s', duration: '4.1s' },
  { id: 6, left: '20%', top: '52%', size: 1.6, delay: '0.9s', duration: '5.0s' },
  { id: 7, left: '7%', top: '68%', size: 2.2, delay: '2.4s', duration: '3.8s' },
  { id: 8, left: '29%', top: '18%', size: 1.5, delay: '1.3s', duration: '4.6s' },
  { id: 9, left: '71%', top: '16%', size: 1.6, delay: '0.5s', duration: '4.3s' },
  { id: 10, left: '79%', top: '11%', size: 2.4, delay: '1.7s', duration: '3.7s' },
  { id: 11, left: '86%', top: '26%', size: 1.9, delay: '0.4s', duration: '4.5s' },
  { id: 12, left: '94%', top: '19%', size: 2.2, delay: '2.1s', duration: '3.9s' },
  { id: 13, left: '82%', top: '42%', size: 1.7, delay: '1.2s', duration: '4.9s' },
  { id: 14, left: '92%', top: '53%', size: 2.1, delay: '0.8s', duration: '4.2s' },
  { id: 15, left: '75%', top: '66%', size: 1.6, delay: '1.9s', duration: '4.7s' },
  { id: 16, left: '89%', top: '76%', size: 2.0, delay: '0.3s', duration: '3.8s' },
];

const DIAL_RADIUS = 51;
const DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_RADIUS;

const DIAL_GRADIENTS = {
  days: ['#0f7a60', '#58e2bf', '#f3fff9'],
  hours: ['#9f7224', '#f2ca74', '#fff7e0'],
  minutes: ['#0d6e66', '#4bdcd0', '#e6fffb'],
  seconds: ['#b88732', '#f8dc94', '#fffdf2'],
};

/**
 * Smoothly updates an orbital dial's 60fps SVG progress arc and orbiting comet bead.
 */
function applyDialProgress(arcEl, orbitGroupEl, rawFraction) {
  const f = Math.max(0, Math.min(1, rawFraction));
  if (arcEl) {
    arcEl.style.strokeDashoffset = (DIAL_CIRCUMFERENCE * (1 - f)).toFixed(2);
  }
  if (orbitGroupEl) {
    const deg = (f * 360).toFixed(2);
    orbitGroupEl.setAttribute('transform', `rotate(${deg} 60 60)`);
    orbitGroupEl.style.opacity = f > 0.004 ? '1' : '0';
  }
}

/**
 * Preserved Dual Heartbeat ECG wing accent styled in moonlight silver & starlight hues.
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
 */
function ChevronIcon({ direction }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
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
 * Luxury Haute-Horlogerie Orbital Ring Dial.
 * Circular smoked-amethyst frosted glass dial framed by precision compass ticks,
 * a silky 60fps SVG progress arc, and an orbiting luminous pearl-rose spark bead.
 */
function OrbitalDial({ unitKey, label, value, initialFraction, registerRefs }) {
  const arcRef = useRef(null);
  const orbitRef = useRef(null);

  useEffect(() => {
    registerRefs(unitKey, {
      arc: arcRef.current,
      orbit: orbitRef.current,
    });
    return () => registerRefs(unitKey, null);
  }, [unitKey, registerRefs]);

  const formatted = String(value).padStart(2, '0');
  const clampedInitial = Math.max(0, Math.min(1, initialFraction));
  const dashOffset = (DIAL_CIRCUMFERENCE * (1 - clampedInitial)).toFixed(2);
  const initialAngle = (clampedInitial * 360).toFixed(2);
  const [c1, c2, c3] = DIAL_GRADIENTS[unitKey] ?? DIAL_GRADIENTS.days;
  const gradId = `no-dial-grad-${unitKey}`;

  return (
    <article
      className={`orb-dial orb-dial--${unitKey}`}
      aria-label={`${value} ${label.toLowerCase()}`}
    >
      <div className="orb-dial-core" aria-hidden="true" />
      <svg
        viewBox="0 0 120 120"
        className="orb-dial-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={c1} />
            <stop offset="52%" stopColor={c2} />
            <stop offset="100%" stopColor={c3} />
          </linearGradient>
        </defs>

        {/* Outer precision watch-bezel compass ticks */}
        <circle
          cx="60"
          cy="60"
          r="57.5"
          className="orb-dial-ticks"
        />

        {/* Delicate base track */}
        <circle
          cx="60"
          cy="60"
          r={DIAL_RADIUS}
          className="orb-dial-track"
        />

        {/* Smooth 60fps progress arc starting at 12 o'clock */}
        <circle
          ref={arcRef}
          cx="60"
          cy="60"
          r={DIAL_RADIUS}
          className="orb-dial-arc"
          stroke={`url(#${gradId})`}
          strokeDasharray={DIAL_CIRCUMFERENCE.toFixed(2)}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 60 60)"
        />

        {/* Orbiting pearl-rose comet tip bead */}
        <g
          ref={orbitRef}
          className="orb-dial-orbit"
          transform={`rotate(${initialAngle} 60 60)`}
          style={{ opacity: clampedInitial > 0.004 ? 1 : 0 }}
        >
          <circle cx="60" cy="9" r="5.4" className="orb-dial-bead-halo" />
          <circle cx="60" cy="9" r="2.7" className="orb-dial-bead" />
        </g>

        {/* Inner whisper hairline ring */}
        <circle cx="60" cy="60" r="43.5" className="orb-dial-inner-ring" />
      </svg>

      <div className="orb-dial-readout">
        <span
          className={`orb-dial-number ${formatted.length >= 3 ? 'orb-dial-number--wide' : ''}`}
          key={`${unitKey}-${formatted}`}
        >
          {formatted}
        </span>
        <span className="orb-dial-rule" aria-hidden="true" />
        <span className="orb-dial-label">{label}</span>
      </div>
    </article>
  );
}

/**
 * Midnight Atelier Birthday Reveal Screen.
 * Preserves target date, countdown math, wish order/texts/timing/word-by-word animation,
 * and both ECG/heartbeat animations while presenting a sleek frosted moon-glass
 * chronograph dock that keeps the moonlit couple completely unobstructed.
 */
export default function BirthdayReveal({
  sealMonogram = 'PB',
  sealLabel = 'I LOVE YOU HERMY PAPA...',
  headingEmoji = '😘',
} = {}) {
  const [remaining, setRemaining] = useState(() => getRemainingMs());
  const [wishes] = useState(() => buildShuffledWishes());
  const [messageIndex, setMessageIndex] = useState(0);
  const [activeWishEmoji, setActiveWishEmoji] = useState(
    () => WISH_LOVE_EMOJIS[Math.floor(Math.random() * WISH_LOVE_EMOJIS.length)]
  );
  const [messageVisible, setMessageVisible] = useState(true);
  const [isPortrait, setIsPortrait] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(orientation: portrait)').matches
      : false
  );

  const messageIndexRef = useRef(0);
  const activeWishEmojiRef = useRef(activeWishEmoji);
  const lastEmojiByWishRef = useRef(new Map([[0, activeWishEmoji]]));
  const messageRowRef = useRef(null);
  const messageTextRef = useRef(null);
  const switchTimeoutRef = useRef(null);
  const rotationRef = useRef(null);
  const facetRefsMap = useRef({});
  const lastSecondRef = useRef(Math.floor(getRemainingMs() / 1000));

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(orientation: portrait)');
    const syncOrientation = () => setIsPortrait(mq.matches);
    mq.addEventListener('change', syncOrientation);
    window.addEventListener('resize', syncOrientation);
    return () => {
      mq.removeEventListener('change', syncOrientation);
      window.removeEventListener('resize', syncOrientation);
    };
  }, []);

  const registerFacetRefs = useCallback((unitKey, refs) => {
    if (refs) {
      facetRefsMap.current[unitKey] = refs;
    } else {
      delete facetRefsMap.current[unitKey];
    }
  }, []);

  /* Synchronous 60fps progress rail animation + exact second-boundary countdown updates */
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const syncVisuals = (nowRemaining) => {
      const fractions = computeRingFractions(nowRemaining);
      const map = facetRefsMap.current;
      (['days', 'hours', 'minutes', 'seconds']).forEach((key) => {
        const entry = map[key];
        if (entry) {
          applyDialProgress(entry.arc, entry.orbit, fractions[key]);
        }
      });
    };

    const initialRemaining = getRemainingMs();
    syncVisuals(initialRemaining);

    if (prefersReducedMotion) {
      const timer = window.setInterval(() => {
        const nextRemaining = getRemainingMs();
        setRemaining(nextRemaining);
        syncVisuals(nextRemaining);
      }, 1000);
      return () => window.clearInterval(timer);
    }

    let rafId = 0;
    const tick = () => {
      const nextRemaining = getRemainingMs();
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

  const { days, hours, minutes, seconds } = computeCountdownUnits(remaining);
  const initialFractions = computeRingFractions(remaining);

  const facetConfigs = [
    {
      unitKey: 'days',
      label: 'DAYS',
      value: days,
      initialFraction: initialFractions.days,
    },
    {
      unitKey: 'hours',
      label: 'HOURS',
      value: hours,
      initialFraction: initialFractions.hours,
    },
    {
      unitKey: 'minutes',
      label: 'MINUTES',
      value: minutes,
      initialFraction: initialFractions.minutes,
    },
    {
      unitKey: 'seconds',
      label: 'SECONDS',
      value: seconds,
      initialFraction: initialFractions.seconds,
    },
  ];

  const wishWords = wishes[messageIndex].split(' ');
  const activeHue = WISH_ACCENT_HUES[messageIndex % WISH_ACCENT_HUES.length];

  return (
    <>
      {/* Responsive Noir Orchid Couple Backdrop + Rich Romantic Surrounding Scene */}
      <div className="tc-backdrop" aria-hidden="true">
        {/* Layer 1: Full-bleed romantic orchid cloud & lake horizon filling empty sides */}
        <img
          key={isPortrait ? 'ambient-portrait' : 'ambient-landscape'}
          src={isPortrait ? ambientPortraitBg : ambientLandscapeBg}
          alt=""
          referrerPolicy="no-referrer"
          className="tc-backdrop-ambient"
          decoding="async"
        />

        {/* Layer 2: Soft glowing rose & lilac nebula aura clouds on left & right */}
        <div className="tc-backdrop-nebula" />

        {/* Layer 3: Dreamy drifting blush-rose & amethyst bokeh orbs */}
        <div className="tc-backdrop-bokeh">
          {AMBIENT_BOKEH.map((orb) => (
            <span
              key={orb.id}
              className="tc-bokeh-orb"
              style={{
                left: orb.left,
                top: orb.top,
                width: `${orb.size}px`,
                height: `${orb.size}px`,
                background: `radial-gradient(circle, ${orb.color} 0%, transparent 72%)`,
                animationDelay: orb.delay,
                animationDuration: orb.duration,
              }}
            />
          ))}
        </div>

        {/* Layer 4: Delicate twinkling side starfield */}
        <div className="tc-backdrop-stars">
          {AMBIENT_STARS.map((star) => (
            <span
              key={star.id}
              className="tc-side-star"
              style={{
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
            />
          ))}
        </div>

        {/* Layer 5: Full-lit kissing & embracing couple (calves extend naturally behind timer) */}
        <img
          key={isPortrait ? 'reveal-portrait' : 'reveal-landscape'}
          src={isPortrait ? midnightPortraitBackdrop : midnightLandscapeBackdrop}
          alt=""
          referrerPolicy="no-referrer"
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
        {/* Romantic Header — Twin-Arc PB Crest · Sleek Dedication Line · Poetic Heading */}
        <header className="tc-header">
          <span className="tc-badge-monogram" aria-hidden="true">
            <span className="tc-badge-orbit" />
            {sealMonogram === 'PB' ? (
              <PBHeartLogo
                className="tc-pb-logo"
                primaryColor="#F3FFF9"
                accentColor="#F2CA74"
              />
            ) : (
              sealMonogram
            )}
          </span>

          <p className="tc-dedication">
            <span className="tc-dedication-text">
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
            </span>
          </p>

          <h1 className="tc-title">
            ஓய் என்னவளே... உனதவனுக்காக உன்னவன் முன்பே பிறந்த என் அழகியே, என்னவள் பிறந்த
            அந்நொடிக்காக ஒவ்வொரு நொடிகளையும் எண்ணிக்கொண்டு காத்திருக்கிறேன்{' '}
            <span className="tc-title-accent-wrap">
              <span className="tc-title-accent">அன்பே...</span>
              <span className="tc-title-emoji">{headingEmoji}</span>
            </span>
          </h1>
        </header>

        {/* Central Open Window Keeping the Moonlit Couple Clear */}
        <RomanticSilhouettes />

        {/* Seamlessly Anchored Moonlight Chronograph Observatory */}
        <div className="mr-observatory" role="region" aria-label="Birthday countdown">
          {/* Sleek Wish Ribbon with Preserved Dual Heartbeat ECG Animations */}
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
                '--p6-wish-accent': `hsl(${activeHue} 95% 86%)`,
                '--p6-wish-glow': `hsla(${activeHue}, 95%, 74%, 0.86)`,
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

          {/* Completely Remodeled Haute-Horlogerie Orbital Ring Chronograph */}
          <div className="orb-chrono-rail" aria-label="Time remaining">
            <span className="orb-meridian" aria-hidden="true" />
            {facetConfigs.map((cfg, idx) => (
              <Fragment key={cfg.unitKey}>
                <OrbitalDial
                  unitKey={cfg.unitKey}
                  label={cfg.label}
                  value={cfg.value}
                  initialFraction={cfg.initialFraction}
                  registerRefs={registerFacetRefs}
                />
                {idx < facetConfigs.length - 1 && (
                  <span className="orb-link" aria-hidden="true">
                    <svg viewBox="0 0 24 22" className="tc-divider-heart">
                      <path d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z" />
                    </svg>
                  </span>
                )}
              </Fragment>
            ))}
          </div>

          {/* Minimal Starlight Target Date Rule */}
          <p className="tc-target-date">
            <svg viewBox="0 0 24 22" className="tc-date-heart" aria-hidden="true">
              <path d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z" />
            </svg>
            <span>3 February 2027</span>
            <span className="tc-date-dot" aria-hidden="true">·</span>
            <span>12:00 AM</span>
            <svg viewBox="0 0 24 22" className="tc-date-heart" aria-hidden="true">
              <path d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z" />
            </svg>
          </p>
        </div>
      </section>
    </>
  );
}
