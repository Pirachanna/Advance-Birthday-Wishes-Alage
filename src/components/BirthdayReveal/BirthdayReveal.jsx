import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import PBHeartLogo from '../PBHeartLogo.tsx';
import RomanticSilhouettes from '../RomanticSilhouettes.tsx';
import midnightLandscapeBackdrop from '../../assets/images/amber_couple_landscape.jpg';
import midnightPortraitBackdrop from '../../assets/images/amber_couple_portrait.jpg';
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

/* Warm Amber, Champagne Gold, Burnished Copper & Rose-Gold hue palette */
const WISH_ACCENT_HUES = [34, 22, 42, 14, 30, 38, 10, 26, 46, 18];

/**
 * Smoothly updates a facet's linear liquid-starlight progress rail and gliding
 * moonstone tip bead directly at 60fps via refs.
 */
function applyFacetProgress(fillEl, beadEl, rawFraction) {
  const f = Math.max(0, Math.min(1, rawFraction));
  const pct = (f * 100).toFixed(3);
  if (fillEl) {
    fillEl.style.transform = `scaleX(${f.toFixed(4)})`;
  }
  if (beadEl) {
    beadEl.style.left = `${pct}%`;
    beadEl.style.opacity = f > 0.008 ? '1' : '0';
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
 * Architectural Moonlight-Glass Chronograph Time Facet.
 * Large editorial serif numeral + crisp tracked label + silky 60fps liquid-starlight
 * progress rail with a gliding moonstone tip bead synced directly to TARGET_TIME.
 */
function TimeFacet({ unitKey, label, value, initialFraction, registerRefs }) {
  const fillRef = useRef(null);
  const beadRef = useRef(null);

  useEffect(() => {
    registerRefs(unitKey, {
      fill: fillRef.current,
      bead: beadRef.current,
    });
    return () => registerRefs(unitKey, null);
  }, [unitKey, registerRefs]);

  const formatted = String(value).padStart(2, '0');
  const clampedInitial = Math.max(0, Math.min(1, initialFraction));

  return (
    <article
      className={`tc-facet tc-facet--${unitKey}`}
      aria-label={`${value} ${label.toLowerCase()}`}
    >
      <div className="tc-facet-inner">
        <div className="tc-facet-aura" aria-hidden="true" />

        <div className="tc-facet-value-wrap">
          <span
            className={`tc-facet-number ${formatted.length >= 3 ? 'tc-facet-number--wide' : ''}`}
            key={`${unitKey}-${formatted}`}
          >
            {formatted}
          </span>
        </div>

        <span className="tc-facet-label">{label}</span>

        <div className="tc-facet-rail" aria-hidden="true">
          <div
            ref={fillRef}
            className="tc-facet-rail-fill"
            style={{ transform: `scaleX(${clampedInitial.toFixed(4)})` }}
          />
          <span
            ref={beadRef}
            className="tc-facet-rail-bead"
            style={{
              left: `${(clampedInitial * 100).toFixed(3)}%`,
              opacity: clampedInitial > 0.008 ? 1 : 0,
            }}
          />
        </div>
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
  sealLabel = 'I LOVE YOU ALAGU KUTTY',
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
          applyFacetProgress(entry.fill, entry.bead, fractions[key]);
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
      {/* Responsive Moonlit Sapphire Backdrop (Landscape / Portrait) */}
      <div className="tc-backdrop" aria-hidden="true">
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
        {/* Romantic Header — PB Monogram · Dedication · Poetic Heading */}
        <header className="tc-header">
          <span className="tc-badge-monogram" aria-hidden="true">
            <span className="tc-badge-orbit" />
            {sealMonogram === 'PB' ? (
              <PBHeartLogo
                className="tc-pb-logo"
                primaryColor="#FFF8EE"
                accentColor="#FFD494"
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

          {/* Redesigned Unified Frosted Moon-Glass Chronograph Dock */}
          <div className="tc-chrono-dock" aria-label="Time remaining">
            <span className="tc-chrono-sheen" aria-hidden="true" />
            {facetConfigs.map((cfg, idx) => (
              <Fragment key={cfg.unitKey}>
                <TimeFacet
                  unitKey={cfg.unitKey}
                  label={cfg.label}
                  value={cfg.value}
                  initialFraction={cfg.initialFraction}
                  registerRefs={registerFacetRefs}
                />
                {idx < facetConfigs.length - 1 && (
                  <span className="tc-facet-divider" aria-hidden="true">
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
