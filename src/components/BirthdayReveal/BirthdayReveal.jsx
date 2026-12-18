import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import PBHeartLogo from '../PBHeartLogo.tsx';
import './BirthdayReveal.css';

const TARGET_TIME = Date.parse('2027-02-02T18:30:00Z');
const REVEAL_BACKDROP_SRC = './src/assets/images/p6_reveal_silhouette_landscape.jpg';
const REVEAL_BACKDROP_PORTRAIT_SRC = './src/assets/images/p6_reveal_silhouette_landscape.jpg';

const MESSAGES = [
  'Advance Happy Birthday Hermy Alagi',
  'Advance Happy Birthday Di En Alagu Bhuvaneswari',
  'Advance Happy Birthday Di En Alagu Bhuvanavey',
  'Advance Happy Birthday Prachu Bhuvana',
  'Advance Happy Birthday Prachu Bhuvaneswari',
  'Advance Happy Birthday Pirachanna Bhuvaneswari',
  'Advance Happy Birthday Pirachanna Bhuvana',
  'Advance Happy Birthday Di En Alagu Pondatiyeee',
  'Advance Happy Birthday Alage',
  'Advance Happy Birthday Chellame',
  'Advance Happy Birthday Thangame',
  'Advance Happy Birthday Di En Alagi',
  'Advance Happy Birthday Di En Hermy Alagi',
  'Advance Happy Birthday Di Ennavaley',
  'Advance Happy Birthday Di En Alagu Chellame',
  'Advance Happy Birthday Di En Alagu Thangame',
  'Advance Happy Birthday Di En Alagu Papaaa',
  'Advance Happy Birthday Papaaaaaa',
  'Advance Happy Birthday Di En Alagu Papa vey',
  'Advance Happy Birthday Papu Kutty',
  'Advance Happy Birthday Di En Alagu Dhevatha Chella Thanga Peralagi Pondatiyeee',
  'Advance Happy Birthday Kutty Pisku',
  'Advance Happy Birthday Di En Alagu Kutty Chellame',
  'Advance Happy Birthday Di En Alagu Kutty Thangame',
  'Advance Happy Birthday Di En Uyirey',
  'Advance Happy Birthday Di En Uyirilum Melanavaley',
  'Advance Happy Birthday Di En Alagu Dhevathaiyeee',
  'Advance Happy Birthday Di En Alagiyeee',
  'Ummmmaaaa Papaaaa',
  'Oiii Angaium Ummmmmaa Papaaaaaaaaaa',
  'Ma Love You',
  'Love You Alage',
  'Love You Di En Alagu Pondatiyeeeeeeeeeee',
];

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

/* Romantic Moonlit Blossom-Rose & Lavender hue rotation (Zero Brown/Orange) */
const WISH_ACCENT_HUES = [332, 306, 342, 288, 324, 336, 298, 348, 316, 282];

/**
 * Color-coordinated Heartbeat ECG wing accent.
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
 * P Model 6 — Nocturne Rose-Gold Atelier Birthday Reveal & Astronomical Horology Countdown.
 * Preserves 100% of existing text, all 30 wishes verbatim in original order,
 * exact emoji shuffle, 4500ms cadence, target date, and dual heartbeat ECG animations.
 *
 * @param {object} [props]
 * @param {string} [props.sealMonogram]
 * @param {string} [props.sealLabel]
 * @param {string} [props.headingEmoji]
 */
export default function BirthdayReveal({
  sealMonogram = 'PB',
  sealLabel = 'I LOVE YOU BUJJI KUTTY...💓',
  headingEmoji = '😘',
} = {}) {
  const [remaining, setRemaining] = useState(() => Math.max(0, TARGET_TIME - Date.now()));
  const [messageIndex, setMessageIndex] = useState(0);
  const [activeWishEmoji, setActiveWishEmoji] = useState(
    () => WISH_LOVE_EMOJIS[Math.floor(Math.random() * WISH_LOVE_EMOJIS.length)]
  );
  const [messageVisible, setMessageVisible] = useState(true);
  const [backdropReady, setBackdropReady] = useState(true);
  const [isPortrait, setIsPortrait] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-aspect-ratio: 4 / 5)').matches
      : false
  );
  const messageIndexRef = useRef(0);
  const activeWishEmojiRef = useRef(activeWishEmoji);
  const lastEmojiByWishRef = useRef(new Map([[0, activeWishEmoji]]));

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(max-aspect-ratio: 4 / 5)');
    const syncOrientation = () => setIsPortrait(mq.matches);
    mq.addEventListener('change', syncOrientation);
    window.addEventListener('resize', syncOrientation);
    return () => {
      mq.removeEventListener('change', syncOrientation);
      window.removeEventListener('resize', syncOrientation);
    };
  }, []);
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
      const nextIndex = (messageIndexRef.current + delta + MESSAGES.length) % MESSAGES.length;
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
  }, []);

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
  const units = [
    ['DAYS', Math.floor(totalSeconds / 86400)],
    ['HOURS', Math.floor((totalSeconds % 86400) / 3600)],
    ['MINUTES', Math.floor((totalSeconds % 3600) / 60)],
    ['SECONDS', totalSeconds % 60],
  ];

  const wishWords = MESSAGES[messageIndex].split(' ');
  const activeHue = WISH_ACCENT_HUES[messageIndex % WISH_ACCENT_HUES.length];

  return (
    <>
      {/* Romantic Couple Silhouette Backdrop (Full-Bleed Landscape PC / Native Portrait Mobile) */}
      <div className="ms-reveal-backdrop" aria-hidden="true">
        {backdropReady && (
          <>
            <img
              src={REVEAL_BACKDROP_SRC}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="ms-reveal-backdrop-fill"
            />
            <img
              key={isPortrait ? 'reveal-portrait' : 'reveal-landscape'}
              src={isPortrait ? REVEAL_BACKDROP_PORTRAIT_SRC : REVEAL_BACKDROP_SRC}
              alt=""
              referrerPolicy="no-referrer"
              className="ms-reveal-backdrop-img"
              onError={() => setBackdropReady(false)}
            />
          </>
        )}
        <div className="ms-reveal-backdrop-scrim" />
        <div className="p6-reveal-warm-veil" />
      </div>

      <section className="ms-reveal-stage p6-reveal-stage" aria-label="Midnight Surprise Birthday Countdown">
        {/* Soft Rose-Gold Volumetric Ambient Glow behind bottom stage */}
        <div className="ms-reveal-ambient-glow" aria-hidden="true" />

        {/* Wax-Seal Monogram Crest & Dedication Header */}
        <header className="ms-reveal-header">
          <div className="ms-reveal-crest" aria-hidden="true">
            <span className="ms-reveal-crest-line" />
            <span className="ms-reveal-seal">
              {sealMonogram === 'PB' ? (
                <PBHeartLogo
                  className="ms-pb-logo ms-pb-logo--reveal"
                  primaryColor="#FFF7FC"
                  accentColor="#F2A9CB"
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
            Oii En Alagiye eppadi en papa piranthanaal varum nu yengikitey iruka{' '}
            <span className="ms-reveal-title-accent">
              di ennavaley<span className="ms-reveal-tight-tail">...{headingEmoji}</span>
            </span>
          </h1>
        </header>

        {/* P Model 6 Open Atelier Keepsake Dock (Unobstructed Silhouette Sky Above) */}
        <div className="ms-reveal-tray p6-reveal-dock" role="region" aria-label="Birthday countdown">
          {/* Top Champagne Rose-Gold Crest Fillet with Centerpiece Diamond */}
          <div className="p6-dock-crest-rule" aria-hidden="true">
            <span className="p6-dock-crest-line" />
            <span className="p6-dock-crest-gem" />
            <span className="p6-dock-crest-line" />
          </div>

          {/* Corner Filigree Accents */}
          <span className="p6-dock-corner p6-dock-corner--tl" aria-hidden="true" />
          <span className="p6-dock-corner p6-dock-corner--tr" aria-hidden="true" />
          <span className="p6-dock-corner p6-dock-corner--bl" aria-hidden="true" />
          <span className="p6-dock-corner p6-dock-corner--br" aria-hidden="true" />

          {/* Rotating Romantic Wishes with Word-by-Word Reveal & Coordinated Dual Heartbeat ECG */}
          <div
            ref={messageRowRef}
            className="ms-reveal-message-row"
            style={{
              '--p6-wish-hue': `${activeHue}`,
              '--p6-wish-accent': `hsl(${activeHue} 82% 79%)`,
              '--p6-wish-glow': `hsla(${activeHue}, 90%, 76%, 0.56)`,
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
                    style={{ animationDelay: `${wordIdx * 55}ms` }}
                  >
                    {word}
                  </span>{' '}
                </Fragment>
              ))}
              <span
                className="ms-reveal-message-emoji p6-wish-word"
                style={{ animationDelay: `${wishWords.length * 55}ms` }}
                aria-hidden="true"
              >
                {activeWishEmoji}
              </span>
              ”
            </p>
            <HeartbeatAccent side="right" />
          </div>

          {/* Hairline Champagne Divider */}
          <div className="ms-reveal-divider" aria-hidden="true">
            <span className="ms-reveal-divider-rule" />
            <span className="ms-reveal-divider-diamond" />
            <span className="ms-reveal-divider-rule" />
          </div>

          {/* Astronomical Horology Medallion Countdown flanked by Gilded Circular Arrows */}
          <div className="ms-reveal-timer-row">
            <button
              type="button"
              onClick={() => handleStepWish(-1)}
              aria-label="Previous wish"
              title="Previous wish"
              className="ms-reveal-nav-arrow"
            >
              <ChevronIcon direction="prev" />
            </button>

            <div className="ms-reveal-timer-grid" aria-label="Time remaining">
              {units.map(([label, value]) => {
                const formatted = String(value).padStart(2, '0');
                return (
                  <article
                    className="ms-reveal-timer-unit p6-horology-dial"
                    key={label}
                    aria-label={`${value} ${label.toLowerCase()}`}
                  >
                    <span className="p6-dial-ticks" aria-hidden="true" />
                    <span className="p6-dial-inner-ring" aria-hidden="true" />
                    <span className="ms-reveal-timer-number" key={`${label}-${formatted}`}>
                      {formatted}
                    </span>
                    <span className="ms-reveal-timer-label">{label}</span>
                  </article>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStepWish(1)}
              aria-label="Next wish"
              title="Next wish"
              className="ms-reveal-nav-arrow"
            >
              <ChevronIcon direction="next" />
            </button>
          </div>

          {/* Clean Unboxed Target Date Line */}
          <p className="ms-reveal-target-date">
            3 February 2027 <span aria-hidden="true">·</span> 12:00 AM
          </p>
        </div>
      </section>
    </>
  );
}
