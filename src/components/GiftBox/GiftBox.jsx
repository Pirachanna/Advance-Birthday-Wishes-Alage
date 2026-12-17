import { useEffect, useRef, useState } from 'react';
import AtmosphereLayer from './AtmosphereLayer.jsx';
import PBHeartLogo from '../PBHeartLogo.tsx';
import { playBoxRevealChime, playRibbonChime } from './giftChime.js';
import './GiftBox.css';

const GIFTBOX_BACKDROP_SRC = './src/assets/images/night_mountain_landscape_1797534280834.jpg';
const GIFTBOX_BACKDROP_PORTRAIT_SRC = './src/assets/images/night_mountain_portrait_1797534278634.jpg';

const RISING_SPARKLES = [
  { x: '-115px', y: '-175px', size: 5, delay: '0.05s', color: '#F4F8FF' },
  { x: '108px', y: '-190px', size: 4, delay: '0.12s', color: '#B8D0FF' },
  { x: '-64px', y: '-230px', size: 6, delay: '0.18s', color: '#D5C6FF' },
  { x: '58px', y: '-215px', size: 4, delay: '0.08s', color: '#FFFFFF' },
  { x: '-14px', y: '-255px', size: 5, delay: '0.22s', color: '#93B8FF' },
  { x: '24px', y: '-185px', size: 3.5, delay: '0.15s', color: '#F4F8FF' },
  { x: '-88px', y: '-140px', size: 3.5, delay: '0.26s', color: '#B8D0FF' },
  { x: '92px', y: '-148px', size: 4.5, delay: '0.2s', color: '#D5C6FF' },
  { x: '-38px', y: '-195px', size: 3, delay: '0.3s', color: '#FFFFFF' },
  { x: '42px', y: '-245px', size: 5, delay: '0.24s', color: '#93B8FF' },
  { x: '-135px', y: '-125px', size: 3.5, delay: '0.32s', color: '#F4F8FF' },
  { x: '132px', y: '-130px', size: 3.5, delay: '0.28s', color: '#B8D0FF' },
];

/**
 * Standalone, reusable 3D Midnight Surprise Gift Box component.
 *
 * Stages:
 * 1. 'closed'   — Closed velvet box with champagne satin bow and invitation CTA.
 * 2. 'untying'  — Ribbon & 3D bow smoothly loosen and drift away (0ms–1250ms).
 * 3. 'opening'  — Hinged velvet lid lifts and rotates backwards with interior rose-gold glow & sparkles (1250ms–3050ms).
 * 4. 'opened'   — Animation completes and triggers `onOpenComplete()`.
 *
 * @param {object} [props]
 * @param {string} [props.title]
 * @param {string} [props.eyebrow]
 * @param {string} [props.invitationText]
 * @param {string} [props.untyingText]
 * @param {string} [props.openingText]
 * @param {string} [props.buttonLabel]
 * @param {string} [props.hintText]
 * @param {string} [props.watchText]
 * @param {string} [props.sealMonogram]
 * @param {string} [props.sealLabel]
 * @param {boolean} [props.showAtmosphere]
 * @param {boolean} [props.enableSound]
 * @param {boolean} [props.fadeOutOnComplete]
 * @param {number} [props.resetKey]
 * @param {(stage: 'closed' | 'untying' | 'opening' | 'opened') => void} [props.onStageChange]
 * @param {() => void} [props.onOpenComplete]
 * @param {React.ReactNode} [props.children]
 */
export default function GiftBox({
  title = 'Midnight Surprise',
  eyebrow = '',
  invitationText = 'Something special is waiting for you...',
  untyingText = '',
  openingText = '',
  buttonLabel = 'Open Your Surprise',
  hintText = '',
  watchText = '',
  sealMonogram = 'PB',
  sealLabel = 'For You',
  showAtmosphere = true,
  enableSound = false,
  fadeOutOnComplete = false,
  resetKey = 0,
  onStageChange,
  onOpenComplete,
  children,
} = {}) {
  const [stage, setStage] = useState('closed');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [backdropReady, setBackdropReady] = useState(true);
  const [previousResetKey, setPreviousResetKey] = useState(resetKey);
  const timersRef = useRef([]);

  if (resetKey !== previousResetKey) {
    setPreviousResetKey(resetKey);
    if (resetKey > 0) {
      setTilt({ x: 0, y: 0 });
      setStage('closed');
    }
  }

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (resetKey > 0) {
      clearTimers();
      if (onStageChange) onStageChange('closed');
    }
  }, [resetKey, onStageChange]);

  const updateStage = (nextStage) => {
    setStage(nextStage);
    if (onStageChange) onStageChange(nextStage);
  };

  const handleOpenSurprise = () => {
    if (stage !== 'closed') return;
    clearTimers();
    setTilt({ x: 0, y: 0 });

    // Stage 2: Untie champagne satin bow & ribbons
    updateStage('untying');
    playRibbonChime(enableSound);

    // Stage 3: Lift & rotate hinged burgundy velvet lid backwards with rose-gold glow & sparkles
    const openTimer = window.setTimeout(() => {
      updateStage('opening');
      playBoxRevealChime(enableSound);
    }, 1250);

    // Stage 4: Notify parent application that the opening animation has completed
    const completeTimer = window.setTimeout(() => {
      updateStage('opened');
      if (onOpenComplete) onOpenComplete();
    }, 3050);

    timersRef.current = [openTimer, completeTimer];
  };

  const handlePointerMove = (e) => {
    if (stage !== 'closed') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-ny * 8).toFixed(2)),
      y: Number((nx * 14).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const isClosed = stage === 'closed';
  const isUntied = stage === 'untying' || stage === 'opening' || stage === 'opened';
  const isLidOpen = stage === 'opening' || stage === 'opened';

  const rigTransform = isLidOpen
    ? 'rotateX(-19deg) rotateY(-20deg) translateY(22px)'
    : stage === 'untying'
      ? 'rotateX(-15deg) rotateY(-24deg) translateY(2px)'
      : `rotateX(${-16 + tilt.x}deg) rotateY(${-28 + tilt.y}deg)`;

  const stageCaption =
    stage === 'closed'
      ? invitationText
      : stage === 'untying'
        ? untyingText
        : openingText;

  const shouldShowChildren = stage === 'opened' && Boolean(children);

  return (
    <div className="ms-gift-root">
      {!shouldShowChildren && (
        <div
          aria-hidden="true"
          className={`ms-gift-backdrop ${isLidOpen ? 'ms-gift-backdrop--lit' : ''}`}
        >
          {backdropReady && (
            <picture className="ms-gift-backdrop-picture">
              <source
                media="(max-aspect-ratio: 4 / 5)"
                srcSet={GIFTBOX_BACKDROP_PORTRAIT_SRC}
              />
              <img
                src={GIFTBOX_BACKDROP_SRC}
                alt=""
                referrerPolicy="no-referrer"
                className="ms-gift-backdrop-img"
                onError={() => setBackdropReady(false)}
              />
            </picture>
          )}
          <div className="ms-gift-backdrop-scrim" />
        </div>
      )}

      {showAtmosphere && <AtmosphereLayer illuminated={isLidOpen} showPetals={false} />}

      {shouldShowChildren ? (
        <div className="ms-gift-stage ms-gift-stage--children">{children}</div>
      ) : (
        <div
          className={`ms-gift-stage ${
            stage === 'opened' && fadeOutOnComplete ? 'ms-gift-stage--fading' : ''
          }`}
        >
          {(eyebrow || title) && (
            <div className={`ms-gift-header ${!isClosed ? 'ms-gift-header--hidden' : ''}`}>
              {eyebrow && <p className="ms-gift-eyebrow">{eyebrow}</p>}
              {title && <h1 className="ms-gift-title">{title}</h1>}
            </div>
          )}

          {/* Centerpiece 3D Velvet Gift Box */}
          <div className="ms-gift-box-slot">
            <div
              className="ms-box-wrapper"
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
            >
              {/* Interior Rose-Gold Volumetric Light Beam */}
              <div
                aria-hidden="true"
                className={`ms-box-magic-beam ${isLidOpen ? 'ms-box-magic-beam--active' : ''}`}
              />

              {/* Rising Enchanted Sparkles */}
              {isLidOpen && (
                <div aria-hidden="true" className="ms-rising-sparkles">
                  {RISING_SPARKLES.map((spark, index) => (
                    <span
                      key={index}
                      className={`ms-rising-sparkle ${
                        stage === 'opened' ? 'ms-rising-sparkle--loop' : ''
                      }`}
                      style={{
                        width: `${spark.size}px`,
                        height: `${spark.size}px`,
                        backgroundColor: spark.color,
                        boxShadow: `0 0 ${spark.size * 3.5}px ${spark.color}`,
                        '--spark-x': spark.x,
                        '--spark-y': spark.y,
                        '--spark-delay': spark.delay,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Levitating Sealed Emblem Card Rising During Opening */}
              {stage === 'opening' && (
                <div aria-hidden="true" className="ms-rising-seal-card">
                  <div className="ms-rising-seal-badge">
                    {sealMonogram === 'PB' ? (
                      <PBHeartLogo className="ms-pb-logo ms-pb-logo--card" />
                    ) : (
                      sealMonogram
                    )}
                  </div>
                  {sealLabel && (
                    <span className="ms-rising-seal-label">
                      {sealLabel.includes('...') ? (
                        <>
                          {sealLabel.slice(0, sealLabel.indexOf('...'))}
                          <span style={{ letterSpacing: 0, fontStyle: 'normal' }}>
                            {sealLabel.slice(sealLabel.indexOf('...')).replace(/\s+/g, '')}
                          </span>
                        </>
                      ) : (
                        (() => {
                          const match = sealLabel.match(/^(.*?)(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)$/u);
                          if (!match) return sealLabel;
                          return (
                            <>
                              {match[1].trimEnd()}
                              <span style={{ letterSpacing: 0, fontStyle: 'normal', marginLeft: '0.18em' }}>
                                {match[2]}
                              </span>
                            </>
                          );
                        })()
                      )}
                    </span>
                  )}
                </div>
              )}

              {/* Interactive 3D Gift Box Stage */}
              <div
                role={isClosed ? 'button' : undefined}
                tabIndex={isClosed ? 0 : -1}
                aria-label={isClosed ? buttonLabel : undefined}
                onClick={handleOpenSurprise}
                onKeyDown={(e) => {
                  if (isClosed && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    handleOpenSurprise();
                  }
                }}
                className={`ms-gift-perspective ${
                  isClosed ? 'ms-gift-perspective--interactive' : ''
                }`}
              >
                <div className="ms-gift-rig" style={{ transform: rigTransform }}>
                  <div className={`ms-gift-float ${isClosed ? '' : 'ms-gift-float--still'}`}>
                    {/* Interior Glowing Burgundy Velvet Chamber */}
                    <div
                      className={`ms-box-interior-cavity ${
                        isLidOpen ? 'ms-box-interior-cavity--lit' : ''
                      }`}
                    />

                    {/* Box Base Faces (Midnight Sapphire Velvet) */}
                    <div className="ms-box-face ms-box-velvet-sapphire ms-box-face--front">
                      <div className="ms-box-inner-rim" />
                      <div
                        className={`ms-ribbon-band-v ms-ribbon-band-v--upper ms-satin-gold-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      <div
                        className={`ms-ribbon-band-v ms-ribbon-band-v--lower ms-satin-gold-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      {sealMonogram === 'PB' && (
                        <div className="ms-box-face-emblem" aria-hidden="true">
                          <PBHeartLogo className="ms-pb-logo ms-pb-logo--box" outerStrokeWidth={4.4} />
                        </div>
                      )}
                    </div>

                    <div className="ms-box-face ms-box-velvet-sapphire ms-box-face--back">
                      <div
                        className={`ms-ribbon-band-v ms-satin-gold-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                    </div>

                    <div className="ms-box-face ms-box-velvet-sapphire ms-box-face--left">
                      <div className="ms-box-inner-rim" />
                      <div
                        className={`ms-ribbon-band-v ms-satin-gold-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                    </div>

                    <div className="ms-box-face ms-box-velvet-sapphire ms-box-face--right">
                      <div className="ms-box-inner-rim" />
                      <div
                        className={`ms-ribbon-band-v ms-ribbon-band-v--upper ms-satin-gold-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      <div
                        className={`ms-ribbon-band-v ms-ribbon-band-v--lower ms-satin-gold-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      {sealMonogram === 'PB' && (
                        <div className="ms-box-face-emblem" aria-hidden="true">
                          <PBHeartLogo className="ms-pb-logo ms-pb-logo--box" outerStrokeWidth={4.4} />
                        </div>
                      )}
                    </div>

                    <div className="ms-box-face ms-box-face--bottom" />

                    {/* Hinged 3D Dark Burgundy Velvet Lid */}
                    <div
                      className={`ms-lid-hinge ${
                        isLidOpen
                          ? 'ms-lid-hinge--open'
                          : stage === 'untying'
                            ? 'ms-lid-hinge--untying'
                            : 'ms-lid-hinge--closed'
                      }`}
                    >
                      <div className="ms-lid-face ms-lid-velvet-burgundy ms-lid-face--front">
                        <div
                          className={`ms-ribbon-band-lid-v ms-satin-gold-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                      </div>

                      <div className="ms-lid-face ms-lid-velvet-burgundy ms-lid-face--back">
                        <div
                          className={`ms-ribbon-band-lid-v ms-satin-gold-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                      </div>

                      <div className="ms-lid-face ms-lid-velvet-burgundy ms-lid-face--left">
                        <div
                          className={`ms-ribbon-band-lid-v ms-satin-gold-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                      </div>

                      <div className="ms-lid-face ms-lid-velvet-burgundy ms-lid-face--right">
                        <div
                          className={`ms-ribbon-band-lid-v ms-satin-gold-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                      </div>

                      <div className="ms-lid-face ms-lid-velvet-burgundy ms-lid-face--top">
                        <div
                          className={`ms-ribbon-band-lid-v ms-satin-gold-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                        <div
                          className={`ms-ribbon-band-lid-h ms-satin-gold-horizontal ${
                            isUntied ? 'ms-ribbon-band-lid-h--loose' : ''
                          }`}
                        />
                      </div>

                      <div className="ms-lid-face ms-lid-face--underside" />

                      {/* Traditional Hand-Tied Moonlit Silver-Ice Satin Bow */}
                      <div className={`ms-bow-stage ${isUntied ? 'ms-bow-untied' : ''}`}>
                        {/* Left Continuous Satin Loop (Folding Back Into Centre Knot) */}
                        <div className="ms-bow-loop ms-bow-loop--left">
                          <svg
                            viewBox="0 0 134 84"
                            className="ms-bow-svg"
                            aria-hidden="true"
                          >
                            <defs>
                              <pattern
                                id="ms-weave-l"
                                width="3"
                                height="3"
                                patternUnits="userSpaceOnUse"
                              >
                                <path
                                  d="M0 1.5 H3 M1.5 0 V3"
                                  stroke="#FFFFFF"
                                  strokeWidth="0.35"
                                  strokeOpacity="0.16"
                                />
                              </pattern>
                              {/* Shaded interior hollow of the folded ribbon loop */}
                              <linearGradient id="ms-loop-l-inner" x1="0%" y1="10%" x2="100%" y2="90%">
                                <stop offset="0%" stopColor="#385086" />
                                <stop offset="42%" stopColor="#213159" />
                                <stop offset="100%" stopColor="#101933" />
                              </linearGradient>
                              {/* Upper back ribbon wall curving out from the knot */}
                              <linearGradient id="ms-loop-l-back" x1="8%" y1="0%" x2="92%" y2="100%">
                                <stop offset="0%" stopColor="#DCE7FF" />
                                <stop offset="32%" stopColor="#9AB5EB" />
                                <stop offset="72%" stopColor="#5C7CC2" />
                                <stop offset="100%" stopColor="#31477A" />
                              </linearGradient>
                              {/* Front folded return edge returning to the knot */}
                              <linearGradient id="ms-loop-l-front" x1="15%" y1="0%" x2="88%" y2="100%">
                                <stop offset="0%" stopColor="#FFFFFF" />
                                <stop offset="28%" stopColor="#C7D8FC" />
                                <stop offset="68%" stopColor="#7C9AD8" />
                                <stop offset="100%" stopColor="#385086" />
                              </linearGradient>
                              {/* Soft satin sheen across the rounded loop curve */}
                              <linearGradient id="ms-loop-l-sheen" x1="0%" y1="0%" x2="100%" y2="65%">
                                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.86" />
                                <stop offset="48%" stopColor="#C4D7FF" stopOpacity="0.28" />
                                <stop offset="100%" stopColor="#2B4070" stopOpacity="0.72" />
                              </linearGradient>
                            </defs>

                            {/* Back half of the continuous ribbon arching up & outward */}
                            <path
                              d="M128 48 C102 18, 60 4, 27 12 C9 17, 3 34, 11 50 C20 66, 62 72, 126 57 Z"
                              fill="url(#ms-loop-l-back)"
                              stroke="rgba(226, 238, 255, 0.42)"
                              strokeWidth="0.85"
                            />

                            {/* Hollow interior pocket where the ribbon turns back inside itself */}
                            <path
                              d="M122 52 C92 64, 42 66, 20 50 C10 42, 12 24, 30 20 C54 15, 92 31, 124 47 Z"
                              fill="url(#ms-loop-l-inner)"
                            />
                            <path
                              d="M118 50 C88 57, 48 56, 28 45 C20 40, 22 30, 34 27 C54 23, 86 35, 119 48 Z"
                              fill="#0D152B"
                              opacity="0.76"
                            />

                            {/* Front ribbon fold curving back into the central knot */}
                            <path
                              d="M129 45 C106 16, 60 3, 27 11 C7 17, 2 37, 13 55 C26 73, 72 74, 127 59 C114 55, 86 52, 60 52 C35 52, 23 44, 26 34 C30 23, 64 25, 129 50 Z"
                              fill="url(#ms-loop-l-front)"
                              stroke="rgba(240, 246, 255, 0.46)"
                              strokeWidth="0.9"
                            />
                            <path
                              d="M129 45 C106 16, 60 3, 27 11 C7 17, 2 37, 13 55 C26 73, 72 74, 127 59 C114 55, 86 52, 60 52 C35 52, 23 44, 26 34 C30 23, 64 25, 129 50 Z"
                              fill="url(#ms-weave-l)"
                            />

                            {/* Soft satin crest highlight along the arched fold */}
                            <path
                              d="M122 43 C97 19, 57 9, 29 15 C17 18, 12 29, 17 39 C27 25, 62 19, 122 46 Z"
                              fill="url(#ms-loop-l-sheen)"
                            />

                            {/* Lower folded lip highlight returning to knot */}
                            <path
                              d="M25 61 C54 70, 92 67, 124 57"
                              stroke="#F2F6FF"
                              strokeWidth="1.1"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.5"
                            />

                            {/* Natural fabric tension pleats compressed as loop enters the knot */}
                            <path
                              d="M128 47 Q108 42 90 41 M128 52 Q106 53 86 55 M126 57 Q107 61 92 63"
                              stroke="#253761"
                              strokeWidth="1.25"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.68"
                            />
                            <path
                              d="M127 49.5 Q109 47 93 47"
                              stroke="#FFFFFF"
                              strokeWidth="0.9"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.56"
                            />
                          </svg>
                        </div>

                        {/* Right Continuous Satin Loop (Slight Hand-Tied Asymmetry) */}
                        <div className="ms-bow-loop ms-bow-loop--right">
                          <svg
                            viewBox="0 0 136 86"
                            className="ms-bow-svg"
                            aria-hidden="true"
                          >
                            <defs>
                              <pattern
                                id="ms-weave-r"
                                width="3"
                                height="3"
                                patternUnits="userSpaceOnUse"
                              >
                                <path
                                  d="M0 1.5 H3 M1.5 0 V3"
                                  stroke="#FFFFFF"
                                  strokeWidth="0.35"
                                  strokeOpacity="0.16"
                                />
                              </pattern>
                              <linearGradient id="ms-loop-r-inner" x1="0%" y1="10%" x2="100%" y2="90%">
                                <stop offset="0%" stopColor="#101933" />
                                <stop offset="56%" stopColor="#253761" />
                                <stop offset="100%" stopColor="#435E99" />
                              </linearGradient>
                              <linearGradient id="ms-loop-r-back" x1="12%" y1="0%" x2="88%" y2="100%">
                                <stop offset="0%" stopColor="#DCE7FF" />
                                <stop offset="34%" stopColor="#94AFE6" />
                                <stop offset="74%" stopColor="#5676BC" />
                                <stop offset="100%" stopColor="#2E4375" />
                              </linearGradient>
                              <linearGradient id="ms-loop-r-front" x1="14%" y1="0%" x2="86%" y2="100%">
                                <stop offset="0%" stopColor="#FFFFFF" />
                                <stop offset="30%" stopColor="#BFD2FA" />
                                <stop offset="70%" stopColor="#7290CF" />
                                <stop offset="100%" stopColor="#354C80" />
                              </linearGradient>
                              <linearGradient id="ms-loop-r-sheen" x1="15%" y1="0%" x2="95%" y2="75%">
                                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                                <stop offset="50%" stopColor="#BFD3FF" stopOpacity="0.24" />
                                <stop offset="100%" stopColor="#273A69" stopOpacity="0.75" />
                              </linearGradient>
                            </defs>

                            {/* Back ribbon wall */}
                            <path
                              d="M8 49 C34 19, 77 5, 110 13 C128 18, 134 36, 125 52 C116 68, 74 74, 10 58 Z"
                              fill="url(#ms-loop-r-back)"
                              stroke="rgba(226, 238, 255, 0.4)"
                              strokeWidth="0.85"
                            />

                            {/* Shaded inner loop pocket */}
                            <path
                              d="M14 53 C44 66, 94 67, 116 51 C126 43, 124 25, 106 21 C82 16, 44 32, 12 48 Z"
                              fill="url(#ms-loop-r-inner)"
                            />
                            <path
                              d="M18 51 C48 58, 88 57, 108 46 C116 41, 114 31, 102 28 C82 24, 50 36, 17 49 Z"
                              fill="#0D152B"
                              opacity="0.78"
                            />

                            {/* Front returning satin fold */}
                            <path
                              d="M7 46 C30 16, 77 4, 110 12 C130 18, 135 38, 124 56 C111 74, 64 75, 9 60 C22 56, 50 53, 76 53 C101 53, 113 45, 110 35 C106 24, 72 26, 7 51 Z"
                              fill="url(#ms-loop-r-front)"
                              stroke="rgba(240, 246, 255, 0.42)"
                              strokeWidth="0.9"
                            />
                            <path
                              d="M7 46 C30 16, 77 4, 110 12 C130 18, 135 38, 124 56 C111 74, 64 75, 9 60 C22 56, 50 53, 76 53 C101 53, 113 45, 110 35 C106 24, 72 26, 7 51 Z"
                              fill="url(#ms-weave-r)"
                            />

                            {/* Soft upper satin highlight */}
                            <path
                              d="M14 44 C39 20, 79 10, 107 16 C119 19, 124 30, 119 40 C109 26, 74 20, 14 47 Z"
                              fill="url(#ms-loop-r-sheen)"
                            />

                            {/* Lower folded lip highlight */}
                            <path
                              d="M12 58 C44 68, 82 71, 111 62"
                              stroke="#F2F6FF"
                              strokeWidth="1.05"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.46"
                            />

                            {/* Tension pleats pinched into the central knot */}
                            <path
                              d="M8 48 Q28 43 46 42 M8 53 Q30 54 50 56 M10 58 Q29 62 44 64"
                              stroke="#253761"
                              strokeWidth="1.25"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.68"
                            />
                            <path
                              d="M9 50.5 Q27 48 43 48"
                              stroke="#FFFFFF"
                              strokeWidth="0.9"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.54"
                            />
                          </svg>
                        </div>

                        {/* Draped Left Hanging Ribbon Tail */}
                        <div className="ms-bow-tail ms-bow-tail--left">
                          <svg
                            viewBox="0 0 54 148"
                            className="ms-bow-svg"
                            aria-hidden="true"
                          >
                            <defs>
                              <pattern
                                id="ms-weave-tl"
                                width="3"
                                height="3"
                                patternUnits="userSpaceOnUse"
                              >
                                <path
                                  d="M0 1.5 H3 M1.5 0 V3"
                                  stroke="#FFFFFF"
                                  strokeWidth="0.35"
                                  strokeOpacity="0.18"
                                />
                              </pattern>
                              <linearGradient id="ms-tl-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#3B538B" />
                                <stop offset="22%" stopColor="#A9C2F2" />
                                <stop offset="48%" stopColor="#FFFFFF" />
                                <stop offset="76%" stopColor="#7C9AD8" />
                                <stop offset="100%" stopColor="#31477A" />
                              </linearGradient>
                              <linearGradient id="ms-tl-fold" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.58" />
                                <stop offset="50%" stopColor="#A8C1F5" stopOpacity="0.14" />
                                <stop offset="100%" stopColor="#263966" stopOpacity="0.48" />
                              </linearGradient>
                              <linearGradient id="ms-tl-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#0D152B" stopOpacity="0.92" />
                                <stop offset="18%" stopColor="#253761" stopOpacity="0.34" />
                                <stop offset="100%" stopColor="#253761" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            {/* Main curved satin ribbon tail with deep swallowtail V-notch */}
                            <path
                              d="M19 2 C15 34, 7 74, 4 138 L24 112 L44 144 C46 84, 45 38, 37 2 Z"
                              fill="url(#ms-tl-grad)"
                              stroke="rgba(226, 238, 255, 0.42)"
                              strokeWidth="0.85"
                            />
                            <path
                              d="M19 2 C15 34, 7 74, 4 138 L24 112 L44 144 C46 84, 45 38, 37 2 Z"
                              fill="url(#ms-weave-tl)"
                            />
                            {/* Gently folded satin bevel along left-center crest */}
                            <path
                              d="M23 4 C19 42, 13 82, 12 126 L24 112 L34 128 C35 84, 36 42, 32 4 Z"
                              fill="url(#ms-tl-fold)"
                            />
                            {/* Soft longitudinal silk highlight */}
                            <path
                              d="M25 8 C22 44, 18 78, 17 115"
                              stroke="#FFFFFF"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.48"
                            />
                            {/* Fold crease along inner edge */}
                            <path
                              d="M33 8 C35 46, 36 86, 36 124"
                              stroke="#2C4175"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.4"
                            />
                            {/* Gathered pinch folds where tail emerges under the knot */}
                            <path
                              d="M22 3 Q23 16 21 28 M32 3 Q30 16 31 27"
                              stroke="#253761"
                              strokeWidth="1.3"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.65"
                            />
                            {/* Knot cast shadow over top neck */}
                            <path
                              d="M19 2 C15 34, 7 74, 4 138 L24 112 L44 144 C46 84, 45 38, 37 2 Z"
                              fill="url(#ms-tl-shadow)"
                            />
                          </svg>
                        </div>

                        {/* Draped Right Hanging Ribbon Tail */}
                        <div className="ms-bow-tail ms-bow-tail--right">
                          <svg
                            viewBox="0 0 54 148"
                            className="ms-bow-svg"
                            aria-hidden="true"
                          >
                            <defs>
                              <pattern
                                id="ms-weave-tr"
                                width="3"
                                height="3"
                                patternUnits="userSpaceOnUse"
                              >
                                <path
                                  d="M0 1.5 H3 M1.5 0 V3"
                                  stroke="#FFFFFF"
                                  strokeWidth="0.35"
                                  strokeOpacity="0.18"
                                />
                              </pattern>
                              <linearGradient id="ms-tr-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#31477A" />
                                <stop offset="24%" stopColor="#7C9AD8" />
                                <stop offset="52%" stopColor="#FFFFFF" />
                                <stop offset="78%" stopColor="#A5BFF0" />
                                <stop offset="100%" stopColor="#3B538B" />
                              </linearGradient>
                              <linearGradient id="ms-tr-fold" x1="100%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.54" />
                                <stop offset="52%" stopColor="#9DB7EB" stopOpacity="0.14" />
                                <stop offset="100%" stopColor="#263966" stopOpacity="0.48" />
                              </linearGradient>
                              <linearGradient id="ms-tr-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#0D152B" stopOpacity="0.92" />
                                <stop offset="18%" stopColor="#253761" stopOpacity="0.34" />
                                <stop offset="100%" stopColor="#253761" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M17 2 C9 38, 8 84, 10 144 L30 112 L50 138 C47 74, 39 34, 35 2 Z"
                              fill="url(#ms-tr-grad)"
                              stroke="rgba(226, 238, 255, 0.42)"
                              strokeWidth="0.85"
                            />
                            <path
                              d="M17 2 C9 38, 8 84, 10 144 L30 112 L50 138 C47 74, 39 34, 35 2 Z"
                              fill="url(#ms-weave-tr)"
                            />
                            <path
                              d="M22 4 C18 42, 19 84, 20 128 L30 112 L42 126 C41 82, 35 42, 31 4 Z"
                              fill="url(#ms-tr-fold)"
                            />
                            <path
                              d="M29 8 C32 44, 36 78, 37 115"
                              stroke="#FFFFFF"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.46"
                            />
                            <path
                              d="M21 8 C19 46, 18 86, 18 124"
                              stroke="#2C4175"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.4"
                            />
                            <path
                              d="M22 3 Q24 16 23 27 M32 3 Q31 16 33 28"
                              stroke="#253761"
                              strokeWidth="1.3"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.65"
                            />
                            <path
                              d="M17 2 C9 38, 8 84, 10 144 L30 112 L50 138 C47 74, 39 34, 35 2 Z"
                              fill="url(#ms-tr-shadow)"
                            />
                          </svg>
                        </div>

                        {/* Central Hand-Tied Satin Ribbon Knot (Crossed Twist & Tightly Cinched Wrap) */}
                        <div className="ms-bow-knot">
                          <svg
                            viewBox="0 0 56 54"
                            className="ms-bow-svg"
                            aria-hidden="true"
                          >
                            <defs>
                              <pattern
                                id="ms-knot-weave"
                                width="3"
                                height="3"
                                patternUnits="userSpaceOnUse"
                              >
                                <path
                                  d="M0 1.5 H3 M1.5 0 V3"
                                  stroke="#FFFFFF"
                                  strokeWidth="0.35"
                                  strokeOpacity="0.18"
                                />
                              </pattern>

                              {/* Back crossed ribbon collar peeking out beneath the tight center wrap */}
                              <linearGradient id="ms-knot-under" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#48639E" />
                                <stop offset="38%" stopColor="#8AA7E6" />
                                <stop offset="74%" stopColor="#6583C4" />
                                <stop offset="100%" stopColor="#3B538B" />
                              </linearGradient>

                              {/* Primary folded satin wrap cinching across the knot */}
                              <linearGradient id="ms-knot-wrap" x1="8%" y1="0%" x2="92%" y2="100%">
                                <stop offset="0%" stopColor="#5D7BBF" />
                                <stop offset="22%" stopColor="#B8CEF7" />
                                <stop offset="48%" stopColor="#FFFFFF" />
                                <stop offset="74%" stopColor="#94AFE6" />
                                <stop offset="100%" stopColor="#48639E" />
                              </linearGradient>

                              {/* Overlapping twisted top flap folding diagonally across the knot face */}
                              <linearGradient id="ms-knot-twist" x1="0%" y1="0%" x2="100%" y2="95%">
                                <stop offset="0%" stopColor="#7290CF" />
                                <stop offset="30%" stopColor="#DCE7FF" />
                                <stop offset="56%" stopColor="#FFFFFF" />
                                <stop offset="82%" stopColor="#94AFE6" />
                                <stop offset="100%" stopColor="#4B66A3" />
                              </linearGradient>

                              {/* Subtle transparent sheen & edge contour */}
                              <linearGradient id="ms-knot-turn-ao" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#3D5591" stopOpacity="0.18" />
                                <stop offset="24%" stopColor="#FFFFFF" stopOpacity="0" />
                                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.18" />
                                <stop offset="76%" stopColor="#FFFFFF" stopOpacity="0" />
                                <stop offset="100%" stopColor="#354C80" stopOpacity="0.2" />
                              </linearGradient>

                              <clipPath id="ms-knot-main-clip">
                                <path d="M16 5 C22 2, 34 2.5, 40 6 C42 12, 39 20, 38.5 27 C39 34, 41 42, 37 48 C31 51, 22 50.5, 17 47.5 C13.5 41, 15.5 33, 16 27 C15.5 20, 14 11, 16 5 Z" />
                              </clipPath>
                            </defs>

                            <ellipse
                              cx="28"
                              cy="28"
                              rx="21"
                              ry="20"
                              fill="transparent"
                            />

                            {/* Left & Right gathered ribbon collar compressed where the loops enter the knot */}
                            <path
                              d="M6 19 C11 16, 18 17, 22 21 L22 35 C18 39, 11 39, 6 35 C4 30, 4 24, 6 19 Z"
                              fill="url(#ms-knot-under)"
                              stroke="rgba(226, 238, 255, 0.34)"
                              strokeWidth="0.6"
                            />
                            <path
                              d="M50 19 C45 16, 38 17, 34 21 L34 35 C38 39, 45 39, 50 35 C52 30, 52 24, 50 19 Z"
                              fill="url(#ms-knot-under)"
                              stroke="rgba(226, 238, 255, 0.34)"
                              strokeWidth="0.6"
                            />
                            {/* Compression pleats on the gathered side necks */}
                            <path
                              d="M7 23 Q13 24 18 23 M7 31 Q13 30 18 31 M49 23 Q43 24 38 23 M49 31 Q43 30 38 31"
                              stroke="#3B538B"
                              strokeWidth="1.15"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.54"
                            />

                            {/* Underlying crossed diagonal ribbon edge peeking at top-left & bottom-right */}
                            <path
                              d="M12 8 C17 5, 25 6, 29 11 L20 26 C14 21, 10 14, 12 8 Z"
                              fill="url(#ms-knot-under)"
                            />
                            <path
                              d="M44 45 C39 48, 31 47, 27 42 L36 27 C42 32, 46 39, 44 45 Z"
                              fill="url(#ms-knot-under)"
                            />

                            {/* Primary tightly cinched center wrap (narrow pinched waist, rounded top & bottom) */}
                            <path
                              d="M16 5 C22 2, 34 2.5, 40 6 C42 12, 39 20, 38.5 27 C39 34, 41 42, 37 48 C31 51, 22 50.5, 17 47.5 C13.5 41, 15.5 33, 16 27 C15.5 20, 14 11, 16 5 Z"
                              fill="url(#ms-knot-wrap)"
                              stroke="rgba(226, 238, 255, 0.44)"
                              strokeWidth="0.75"
                            />

                            <g clipPath="url(#ms-knot-main-clip)">
                              <rect x="12" y="0" width="32" height="54" fill="url(#ms-knot-weave)" />
                              <rect x="12" y="0" width="32" height="54" fill="url(#ms-knot-turn-ao)" />

                              {/* Diagonal overlapping twist where the ribbon crosses over itself in the knot */}
                              <path
                                d="M14 7 C21 3, 35 4, 42 11 C40 19, 36 25, 27 29 C19 32, 14 25, 13 17 Z"
                                fill="url(#ms-knot-twist)"
                              />
                              <path
                                d="M14 7 C21 3, 35 4, 42 11 C40 19, 36 25, 27 29 C19 32, 14 25, 13 17 Z"
                                fill="url(#ms-knot-weave)"
                              />

                              {/* Folded satin crease + highlight edge where the twist overlaps the lower wrap */}
                              <path
                                d="M14 21 C21 29, 32 30, 40 19"
                                stroke="#3E5794"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                fill="none"
                                opacity="0.54"
                              />
                              <path
                                d="M15 19.2 C22 26.8, 32 27.6, 39.2 17.5"
                                stroke="#FFFFFF"
                                strokeWidth="1.25"
                                strokeLinecap="round"
                                fill="none"
                                opacity="0.86"
                              />

                              {/* Secondary diagonal crossover tuck crease at the lower waist */}
                              <path
                                d="M15 36 C23 32, 32 33, 39 39"
                                stroke="#48639E"
                                strokeWidth="1.2"
                                strokeLinecap="round"
                                fill="none"
                                opacity="0.48"
                              />
                              <path
                                d="M16 37.5 C23.5 34, 31.5 34.8, 38 40.5"
                                stroke="#EEF4FF"
                                strokeWidth="0.9"
                                strokeLinecap="round"
                                fill="none"
                                opacity="0.58"
                              />

                              {/* Tight vertical tension gathers at top crown and bottom tuck */}
                              <path
                                d="M24 4 Q25.5 11 24.5 17 M31 4.5 Q29.5 11 30 16 M23 49 Q24.5 42 24 37 M31.5 49 Q30 42 30.5 37"
                                stroke="#48639E"
                                strokeWidth="1.05"
                                strokeLinecap="round"
                                fill="none"
                                opacity="0.46"
                              />

                              {/* Soft curved silk highlight on upper rounded twist */}
                              <ellipse
                                cx="27"
                                cy="14.5"
                                rx="8.5"
                                ry="4.5"
                                transform="rotate(-10 27 14.5)"
                                fill="#FFFFFF"
                                opacity="0.58"
                              />
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Studio Pedestal Shadow & Rosy Bounce Glow */}
              <div
                aria-hidden="true"
                className={`ms-pedestal-shadow ${isLidOpen ? 'ms-pedestal-shadow--lit' : ''}`}
              />
            </div>
          </div>

          {/* Invitation Copy & Clickable Open Interaction */}
          <div className="ms-gift-footer">
            {stage !== 'opened' && stageCaption && (
              <p key={stage} className="ms-gift-caption">
                {stageCaption}
              </p>
            )}

            <div className="ms-gift-action-wrap">
              {isClosed ? (
                <button
                  type="button"
                  onClick={handleOpenSurprise}
                  className="ms-open-button"
                >
                  <span className="ms-open-button-seal" aria-hidden="true">
                    {sealMonogram === 'PB' ? (
                      <PBHeartLogo className="ms-pb-logo ms-pb-logo--button" outerStrokeWidth={6.2} />
                    ) : (
                      sealMonogram
                    )}
                  </span>
                  <span>{buttonLabel}</span>
                </button>
              ) : stage !== 'opened' && watchText ? (
                <p className="ms-watch-label">{watchText}</p>
              ) : null}
            </div>

            {isClosed && hintText && <p className="ms-hint-text">{hintText}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
