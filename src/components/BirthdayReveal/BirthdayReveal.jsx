import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import PBHeartLogo from '../PBHeartLogo.tsx';
import landscapeRevealBackdrop from '../../assets/images/reveal_v7_land_1797880506643.jpg';
import portraitRevealBackdrop from '../../assets/images/reveal_v7_port_1797880536055.jpg';
import { buildShuffledWishes } from '../../utils/wishOrder.ts';
import './BirthdayReveal.css';

const TARGET_TIME = Date.parse('2027-02-02T18:30:00Z');
/* Pure love heart emojis only (verified cross-platform color glyphs, no fire/faces) */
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

/* Rose-Blush, Champagne Moon-Gold & Soft Mauve hue rotation matching the twilight artwork */
const WISH_ACCENT_HUES = [342, 34, 326, 22, 350, 40, 315, 28, 336, 18];

/**
 * Blinking champagne-gold & rose SVG heart clasp / emblem (never touches Unicode emojis).
 * @param {{ className?: string }} props
 */
function GoldenHeart({ className = '' }) {
  return (
    <svg viewBox="0 0 24 22" className={`luv-blink-svg-heart ${className}`} aria-hidden="true">
      <path
        d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z"
        fill="url(#nk-heart-gold)"
      />
    </svg>
  );
}

/**
 * Color-coordinated Heartbeat ECG wing accent (SVG heart blinks too!).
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
      className="ms-reveal-arrow-icon"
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
 * Remodeled Twilight Moon-Dial Countdown Medallion.
 * Frosted plum-indigo glass chamber framed with a celestial tick ring,
 * champagne-gold to rose-blush sweeping progress arc, and warm serif rolling numerals.
 *
 * @param {{ label: string, value: number, fraction: number, offsetClass: string }} props
 */
function NecklaceCharm({ label, value, fraction, offsetClass }) {
  const formatted = String(value).padStart(2, '0');
  const clampedFraction = Math.max(0.05, Math.min(1, fraction));
  const radius = 43;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ * (1 - clampedFraction);
  const tipAngle = -Math.PI / 2 + clampedFraction * 2 * Math.PI;
  const tipX = 52 + radius * Math.cos(tipAngle);
  const tipY = 52 + radius * Math.sin(tipAngle);

  return (
    <article
      className={`nk-charm ${offsetClass}`}
      aria-label={`${value} ${label.toLowerCase()}`}
    >
      {/* Champagne-gold bail hook & blinking rose-gold heart clasp */}
      <span className="nk-bail" aria-hidden="true">
        <GoldenHeart className="nk-bail-heart" />
      </span>

      {/* Sculpted Twilight Moon-Dial Progress Ring SVG */}
      <svg viewBox="0 0 104 104" className="nk-ring-svg" aria-hidden="true">
        {/* Delicate outer starlight dial ticks */}
        <circle
          cx="52"
          cy="52"
          r="48.5"
          fill="none"
          stroke="rgba(248, 212, 146, 0.32)"
          strokeWidth="1.2"
          strokeDasharray="1.1 7.36"
          strokeLinecap="round"
        />
        {/* Base orbital track */}
        <circle
          cx="52"
          cy="52"
          r={radius}
          fill="none"
          stroke="rgba(248, 212, 146, 0.2)"
          strokeWidth="1.8"
        />
        {/* Live champagne-gold to rose-blush sweeping arc */}
        <circle
          cx="52"
          cy="52"
          r={radius}
          fill="none"
          stroke="url(#nk-arc-gold)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 52 52)"
          className="nk-progress-arc"
        />
        {/* Glowing moon-pearl tip beacon on active arc */}
        <circle
          cx={tipX}
          cy={tipY}
          r="2.4"
          fill="#FFF8E4"
          className="nk-progress-beacon"
        />
        {/* Subtle inner lower crescent accent */}
        <path
          d="M24 68 A32 32 0 0 0 80 68"
          fill="none"
          stroke="rgba(249, 203, 216, 0.38)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>

      {/* Luminous Frosted Plum-Glass Dial Core with DM Serif Display 3D-Rolling Numerals */}
      <div className="nk-core">
        <span className="nk-number" key={`${label}-${formatted}`}>
          {formatted}
        </span>
        <span className="nk-label">{label}</span>
      </div>
    </article>
  );
}

/**
 * Midnight Plum, Champagne Moon-Gold & Rose-Blush Birthday Reveal.
 * Features the Tamil traditional romantic couple artwork and remodeled moon-dial countdown.
 *
 * @param {object} [props]
 * @param {string} [props.sealMonogram]
 * @param {string} [props.sealLabel]
 * @param {string} [props.headingEmoji]
 */
export default function BirthdayReveal({
  sealMonogram = 'PB',
  sealLabel = 'I LOVE YOU DI EN ALAGU CHELLAME',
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

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(Math.max(0, TARGET_TIME - Date.now()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const stepWish = useCallback((delta) => {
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
  }, [wishes.length]);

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

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const units = [
    ['DAYS', days, Math.min(1, days / 365), 'nk-charm--outer'],
    ['HOURS', hours, (24 - hours) / 24, 'nk-charm--inner'],
    ['MINUTES', minutes, (60 - minutes) / 60, 'nk-charm--inner'],
    ['SECONDS', seconds, (60 - seconds) / 60, 'nk-charm--outer'],
  ];

  const wishWords = wishes[messageIndex].split(' ');
  const activeHue = WISH_ACCENT_HUES[messageIndex % WISH_ACCENT_HUES.length];

  return (
    <>
      {/* Shared gradients for blinking champagne-gold/rose hearts & orbital progress arcs */}
      <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
        <defs>
          <linearGradient id="nk-heart-gold" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FFFBF0" />
            <stop offset="50%" stopColor="#F6D496" />
            <stop offset="100%" stopColor="#B8C8F6" />
          </linearGradient>
          <linearGradient id="nk-arc-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF8E6" />
            <stop offset="52%" stopColor="#F4CA86" />
            <stop offset="100%" stopColor="#94AEF0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Full-Bleed Responsive Twilight Crescent Moon & Tamil Couple Backdrop */}
      <div className="ms-reveal-backdrop" aria-hidden="true">
        <picture className="ms-reveal-backdrop-picture">
          <source media="(orientation: portrait)" srcSet={portraitRevealBackdrop} />
          <img
            src={landscapeRevealBackdrop}
            alt=""
            className="ms-reveal-backdrop-img"
            decoding="async"
          />
        </picture>
        <div className="ms-reveal-backdrop-scrim" />
      </div>

      <section className="ms-reveal-stage p6-reveal-stage" aria-label="Midnight Surprise Birthday Countdown">
        {/* Top Monogram Crest & Heading */}
        <header className="ms-reveal-header">
          <div className="ms-reveal-crest" aria-hidden="true">
            <span className="ms-reveal-crest-line" />
            <span className="ms-reveal-seal">
              {sealMonogram === 'PB' ? (
                <PBHeartLogo
                  className="ms-pb-logo ms-pb-logo--reveal"
                  primaryColor="#FFF6E2"
                  accentColor="#F6C892"
                />
              ) : (
                sealMonogram
              )}
            </span>
            <span className="ms-reveal-crest-line" />
          </div>

          <p className="ms-reveal-dedication">
            {sealLabel.includes('...') ? (
              <>
                {sealLabel.slice(0, sealLabel.indexOf('...'))}
                <span className="ms-reveal-tight-tail">
                  {sealLabel.slice(sealLabel.indexOf('...')).replace(/\s+/g, '')}
                </span>
              </>
            ) : (
              sealLabel
            )}
          </p>

          <h1 className="ms-reveal-title">
            I am truly waiting for my baby girls birthday di ma then I wanna and gonna be the first person to wish my girl chellame and I am always will be{' '}
            <span className="ms-reveal-title-accent">
              alage<span className="ms-reveal-tight-tail">...{headingEmoji}</span>
            </span>
          </h1>
        </header>

        {/* Remodeled Twilight Moon-Dial Pavilion */}
        <div className="ms-reveal-tray nk-sanctuary" role="region" aria-label="Birthday countdown">
          {/* Top Centered Blinking Champagne-Gold Heart Wing Crest */}
          <span className="nk-top-crest" aria-hidden="true">
            <span className="nk-crest-wing" />
            <span className="nk-crest-badge">
              <GoldenHeart className="nk-crest-heart" />
            </span>
            <span className="nk-crest-wing" />
          </span>

          {/* Corner Champagne-Gold Filigree Accents */}
          <span className="nk-corner nk-corner--tl" aria-hidden="true" />
          <span className="nk-corner nk-corner--tr" aria-hidden="true" />
          <span className="nk-corner nk-corner--bl" aria-hidden="true" />
          <span className="nk-corner nk-corner--br" aria-hidden="true" />

          {/* WISH ROW WITH < > NAVIGATION BUTTONS STRAIGHT BESIDE THE WISHES BAY */}
          <div className="nk-wish-controls">
            <button
              type="button"
              onClick={() => handleStepWish(-1)}
              aria-label="Previous wish"
              title="Previous wish"
              className="nk-nav-btn"
            >
              <ChevronIcon direction="prev" />
            </button>

            <div
              ref={messageRowRef}
              className="ms-reveal-message-row nk-wish-bay"
              style={{
                '--p6-wish-hue': `${activeHue}`,
                '--p6-wish-accent': `hsl(${activeHue} 88% 82%)`,
                '--p6-wish-glow': `hsla(${activeHue}, 90%, 74%, 0.56)`,
              }}
            >
              <HeartbeatAccent side="left" />
              <p
                ref={messageTextRef}
                key={messageIndex}
                className={`ms-reveal-message ${messageVisible ? 'is-visible' : ''}`}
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
              className="nk-nav-btn"
            >
              <ChevronIcon direction="next" />
            </button>
          </div>

          {/* Remodeled 4-Unit Moon-Dial Countdown Chambers */}
          <div className="nk-necklace-stage" aria-label="Time remaining">
            <div className="nk-charms-row">
              {units.map(([label, value, fraction], idx) => (
                <Fragment key={label}>
                  <NecklaceCharm
                    label={label}
                    value={value}
                    fraction={fraction}
                    offsetClass=""
                  />
                  {idx < units.length - 1 && (
                    <span className="nk-chain-heart luv-blink-sym-heart" aria-hidden="true">
                      ♥
                    </span>
                  )}
                </Fragment>
              ))}
            </div>
          </div>

          {/* Delicate Target Date Line with Blinking Hearts */}
          <p className="nk-target-date">
            <span className="luv-blink-sym-heart" aria-hidden="true">♥</span>
            3 February 2027
            <span className="nk-date-dot" aria-hidden="true">·</span>
            12:00 AM
            <span className="luv-blink-sym-heart" aria-hidden="true">♥</span>
          </p>
        </div>
      </section>
    </>
  );
}
