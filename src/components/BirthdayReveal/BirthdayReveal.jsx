import { useCallback, useEffect, useRef, useState } from 'react';
import PBHeartLogo from '../PBHeartLogo.tsx';
import './BirthdayReveal.css';

const TARGET_TIME = Date.parse('2027-02-02T18:30:00Z');
const REVEAL_BACKDROP_SRC = './src/assets/images/pc_kiss_silhouette_1797535735386.jpg';
const REVEAL_BACKDROP_PORTRAIT_SRC = './src/assets/images/mobile_kiss_silhouette_1797535734647.jpg';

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

const INITIAL_MESSAGE_EMOJIS = [
  '💖', '😘', '💞', '💋', '💝', '💗', '❤️', '💓', '💕', '💘',
  '😘', '💖', '💋', '💞', '❤️‍🔥', '💗', '💝', '💕', '💓', '😘',
  '❤️', '💘', '💋', '💖', '💗', '💞', '💕', '💝', '💓', '😘',
];

function shuffleEmojis(previous, previousLastEmoji) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const shuffled = [...previous];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    const hasNoAdjacentRepeats = shuffled.every(
      (emoji, index) => index === 0 || emoji !== shuffled[index - 1]
    );
    if (
      shuffled[0] !== previousLastEmoji &&
      hasNoAdjacentRepeats &&
      shuffled.every((emoji, index) => emoji !== previous[index])
    ) {
      return shuffled;
    }
  }
  return [...previous.slice(1), previous[0]];
}

/**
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
      strokeWidth="2"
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
 * Remodeled interior countdown & rotating wish experience styled to match
 * the Midnight Surprise sapphire, dark burgundy velvet & champagne-gold gift box.
 *
 * @param {object} [props]
 * @param {string} [props.sealMonogram]
 * @param {string} [props.sealLabel]
 */
export default function BirthdayReveal({
  sealMonogram = 'PB',
  sealLabel = 'I LOVE YOU CHELLAME...💖',
} = {}) {
  const [remaining, setRemaining] = useState(() => Math.max(0, TARGET_TIME - Date.now()));
  const [messageIndex, setMessageIndex] = useState(0);
  const [messageEmojis, setMessageEmojis] = useState(INITIAL_MESSAGE_EMOJIS);
  const [messageVisible, setMessageVisible] = useState(true);
  const [backdropReady, setBackdropReady] = useState(true);
  const messageIndexRef = useRef(0);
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
      if (delta > 0 && nextIndex === 0) {
        setMessageEmojis((current) => shuffleEmojis(current, current[current.length - 1]));
      }
      messageIndexRef.current = nextIndex;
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

  return (
    <>
      {/* Romantic Couple Silhouette Backdrop (Full-Bleed Landscape on PC, Native 9:16 Portrait on Mobile) */}
      <div className="ms-reveal-backdrop" aria-hidden="true">
        {backdropReady && (
          <picture className="ms-reveal-backdrop-picture">
            <source
              media="(max-aspect-ratio: 4 / 5)"
              srcSet={REVEAL_BACKDROP_PORTRAIT_SRC}
            />
            <img
              src={REVEAL_BACKDROP_SRC}
              alt=""
              referrerPolicy="no-referrer"
              className="ms-reveal-backdrop-img"
              onError={() => setBackdropReady(false)}
            />
          </picture>
        )}
        <div className="ms-reveal-backdrop-scrim" />
      </div>

      <section className="ms-reveal-stage" aria-label="Midnight Surprise Birthday Countdown">
        {/* Rose-Gold Volumetric Interior Glow matching the open box beam */}
        <div className="ms-reveal-ambient-glow" aria-hidden="true" />

        {/* Wax-Gold Monogram Crest & Dedication Header */}
        <header className="ms-reveal-header">
          <div className="ms-reveal-crest" aria-hidden="true">
            <span className="ms-reveal-crest-line" />
            <span className="ms-reveal-seal">
              {sealMonogram === 'PB' ? (
                <PBHeartLogo className="ms-pb-logo ms-pb-logo--reveal" />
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
            Oii alage en alagu papa birthday eppa vaurm nu romba kathukitey iruka{' '}
            <span className="ms-reveal-title-accent">
              di ma<span className="ms-reveal-tight-tail">...🥰</span>
            </span>
          </h1>
        </header>

        {/* Velvet Keepsake Interior Tray */}
        <div className="ms-reveal-tray" role="region" aria-label="Birthday countdown">
          {/* Top Champagne Gold Satin Trim echoing the unwrapped ribbon */}
          <div className="ms-reveal-ribbon-trim" aria-hidden="true" />

          {/* Rotating Romantic Name Wishes flanked by Rose-Gold Heartbeat ECG Traces */}
          <div ref={messageRowRef} className="ms-reveal-message-row">
            <HeartbeatAccent side="left" />
            <p
              ref={messageTextRef}
              className={`ms-reveal-message ${messageVisible ? 'is-visible' : ''}`}
              aria-live="polite"
            >
              “{MESSAGES[messageIndex]}{' '}
              <span className="ms-reveal-message-emoji" aria-hidden="true">
                {messageEmojis[messageIndex]}
              </span>
              ”
            </p>
            <HeartbeatAccent side="right" />
          </div>

          {/* Hairline Champagne-Gold Divider */}
          <div className="ms-reveal-divider" aria-hidden="true">
            <span className="ms-reveal-divider-rule" />
            <span className="ms-reveal-divider-diamond" />
            <span className="ms-reveal-divider-rule" />
          </div>

          {/* Countdown Timer flanked on Left (<) and Right (>) by Wish Arrows */}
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
              {units.map(([label, value]) => (
                <article
                  className="ms-reveal-timer-unit"
                  key={label}
                  aria-label={`${value} ${label.toLowerCase()}`}
                >
                  <span className="ms-reveal-timer-number">{String(value).padStart(2, '0')}</span>
                  <span className="ms-reveal-timer-label">{label}</span>
                </article>
              ))}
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
