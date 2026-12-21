import { useEffect, useRef, useState } from 'react';
import AtmosphereLayer from './AtmosphereLayer.jsx';
import PBHeartLogo from '../PBHeartLogo.tsx';
import { playBoxRevealChime, playRibbonChime } from './giftChime.js';
import GIFTBOX_BACKDROP_SRC from '../../assets/images/gift_crescent_land_1797870296337.jpg';
import GIFTBOX_BACKDROP_PORTRAIT_SRC from '../../assets/images/gift_crescent_port_1797870299717.jpg';
import './GiftBox.css';

const RISING_SPARKLES = [
  { x: '-128px', y: '-185px', size: 5.5, delay: '0.04s', color: '#FFF6E0' },
  { x: '118px', y: '-198px', size: 4.5, delay: '0.1s', color: '#F9C6D8' },
  { x: '-68px', y: '-242px', size: 6, delay: '0.16s', color: '#FFE09E' },
  { x: '62px', y: '-224px', size: 4.5, delay: '0.08s', color: '#FFF8ED' },
  { x: '-16px', y: '-268px', size: 5.5, delay: '0.2s', color: '#F8D496' },
  { x: '26px', y: '-192px', size: 3.5, delay: '0.14s', color: '#FFF5DB' },
  { x: '-96px', y: '-148px', size: 4, delay: '0.26s', color: '#F7BED3' },
  { x: '98px', y: '-156px', size: 4.5, delay: '0.2s', color: '#F4C582' },
  { x: '-42px', y: '-205px', size: 3.5, delay: '0.28s', color: '#FFF9EF' },
  { x: '48px', y: '-252px', size: 5, delay: '0.22s', color: '#FAD2DF' },
  { x: '-142px', y: '-132px', size: 3.5, delay: '0.32s', color: '#FFF4D6' },
  { x: '138px', y: '-138px', size: 4, delay: '0.28s', color: '#F7CC8D' },
  { x: '0px', y: '-218px', size: 4, delay: '0.12s', color: '#FFF6E2' },
  { x: '-84px', y: '-260px', size: 3.5, delay: '0.24s', color: '#FBCBD9' },
];

/**
 * Shared SVG gradient definitions for the romantic Moonlit Blush & Pearl-Lavender
 * sculpted 2-loop silk gift bow (no 4-petal stack, zero brown tones).
 */
function RomanticSilkBowDefs() {
  return (
    <svg width="0" height="0" className="p6-svg-defs" aria-hidden="true">
      <defs>
        <pattern id="p6-silk-weave" width="3.5" height="3.5" patternUnits="userSpaceOnUse">
          <path
            d="M0 1.75 H3.5 M1.75 0 V3.5"
            stroke="#FFF8EA"
            strokeWidth="0.32"
            strokeOpacity="0.18"
          />
        </pattern>

        {/* Wide sculpted outer silk wing gradients — luminous champagne moon-gold & cool pearl */}
        <linearGradient id="p6-wing-front-l" x1="12%" y1="6%" x2="88%" y2="96%">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="22%" stopColor="#FFF2D4" />
          <stop offset="56%" stopColor="#EFC886" />
          <stop offset="86%" stopColor="#BA905E" />
          <stop offset="100%" stopColor="#6D534B" />
        </linearGradient>

        <linearGradient id="p6-wing-front-r" x1="88%" y1="6%" x2="12%" y2="96%">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="24%" stopColor="#FFEFCF" />
          <stop offset="58%" stopColor="#E9C280" />
          <stop offset="86%" stopColor="#B38958" />
          <stop offset="100%" stopColor="#674F4A" />
        </linearGradient>

        {/* Back wall shading of the folded silk bow wing */}
        <linearGradient id="p6-wing-back-l" x1="6%" y1="0%" x2="94%" y2="100%">
          <stop offset="0%" stopColor="#FFEEC9" />
          <stop offset="38%" stopColor="#D7AA6E" />
          <stop offset="76%" stopColor="#8F6E56" />
          <stop offset="100%" stopColor="#463854" />
        </linearGradient>

        <linearGradient id="p6-wing-back-r" x1="94%" y1="0%" x2="6%" y2="100%">
          <stop offset="0%" stopColor="#FFEEC9" />
          <stop offset="38%" stopColor="#D1A469" />
          <stop offset="76%" stopColor="#896953" />
          <stop offset="100%" stopColor="#423450" />
        </linearGradient>

        {/* Cool twilight bronze-indigo hollow interior shadow */}
        <linearGradient id="p6-wing-hollow-l" x1="0%" y1="15%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#7C6158" />
          <stop offset="48%" stopColor="#4E3B52" />
          <stop offset="100%" stopColor="#262044" />
        </linearGradient>

        <linearGradient id="p6-wing-hollow-r" x1="100%" y1="15%" x2="0%" y2="85%">
          <stop offset="0%" stopColor="#7C6158" />
          <stop offset="48%" stopColor="#4E3B52" />
          <stop offset="100%" stopColor="#262044" />
        </linearGradient>

        {/* Pearly champagne specular sheen */}
        <linearGradient id="p6-silk-sheen" x1="0%" y1="0%" x2="100%" y2="68%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
          <stop offset="46%" stopColor="#FFF7E4" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#9E8268" stopOpacity="0" />
        </linearGradient>

        {/* Smooth flowing swallowtail streamers */}
        <linearGradient id="p6-tail-silk-l" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7D6249" />
          <stop offset="22%" stopColor="#EECC8F" />
          <stop offset="50%" stopColor="#FFF9EC" />
          <stop offset="76%" stopColor="#E3BA7B" />
          <stop offset="100%" stopColor="#6E5544" />
        </linearGradient>

        <linearGradient id="p6-tail-silk-r" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6E5544" />
          <stop offset="24%" stopColor="#E3BA7B" />
          <stop offset="50%" stopColor="#FFF9EC" />
          <stop offset="78%" stopColor="#EECC8F" />
          <stop offset="100%" stopColor="#7D6249" />
        </linearGradient>

        <linearGradient id="p6-tail-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#09102A" stopOpacity="0.82" />
          <stop offset="18%" stopColor="#22274D" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#22274D" stopOpacity="0" />
        </linearGradient>

        {/* Soft pillowy central silk knot + warm moon-pearl center clasp */}
        <linearGradient id="p6-knot-silk" x1="8%" y1="0%" x2="92%" y2="100%">
          <stop offset="0%" stopColor="#7F634B" />
          <stop offset="28%" stopColor="#F2D296" />
          <stop offset="52%" stopColor="#FFF9ED" />
          <stop offset="78%" stopColor="#DFB473" />
          <stop offset="100%" stopColor="#644D46" />
        </linearGradient>

        <radialGradient id="p6-pearl-gem" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#FFF5E4" />
          <stop offset="82%" stopColor="#F4CE9E" />
          <stop offset="100%" stopColor="#9C7A68" />
        </radialGradient>

        <clipPath id="p6-knot-pill-clip">
          <rect x="13" y="5" width="34" height="44" rx="14" />
        </clipPath>
      </defs>
    </svg>
  );
}

/**
 * P Model 6 — Moonlit Blossom Twilight 3D Gift Box.
 *
 * Stages:
 * 1. 'closed'   — Closed twilight-plum velvet keepsake box with sculpted 2-loop blush-pearl silk bow.
 * 2. 'untying'  — Silk bow wings, pearl-clasped knot, and swallowtail streamers release smoothly (0ms–1250ms).
 * 3. 'opening'  — Pearl-rimmed hinged lid lifts back revealing blush-moonlight starlight & floating PB card (1250ms–3050ms).
 * 4. 'opened'   — Triggers `onOpenComplete()` and smoothly mounts the P Model 6 birthday reveal.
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
 * @param {import('react').ReactNode} [props.children]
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
  const [isPortrait, setIsPortrait] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(orientation: portrait)').matches
      : false
  );
  const [previousResetKey, setPreviousResetKey] = useState(resetKey);
  const timersRef = useRef([]);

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

    // Stage 2: Untie blossom blush-pearl silk bow & satin ribbons
    updateStage('untying');
    playRibbonChime(enableSound);

    // Stage 3: Lift & hinge open the pearl-trimmed velvet lid with moonlight bloom
    const openTimer = window.setTimeout(() => {
      updateStage('opening');
      playBoxRevealChime(enableSound);
    }, 1250);

    // Stage 4: Transition cleanly to the BirthdayReveal stage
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
    ? 'rotateX(-19deg) rotateY(-22deg) translateY(24px)'
    : stage === 'untying'
      ? 'rotateX(-16deg) rotateY(-26deg) translateY(4px)'
      : `rotateX(${-17 + tilt.x}deg) rotateY(${-31 + tilt.y}deg)`;

  const stageCaption =
    stage === 'closed'
      ? invitationText
      : stage === 'untying'
        ? untyingText
        : openingText;

  const shouldShowChildren = stage === 'opened' && Boolean(children);

  return (
    <div className="ms-gift-root p6-gift-root">
      {!shouldShowChildren && (
        <div
          aria-hidden="true"
          className={`ms-gift-backdrop ${isLidOpen ? 'ms-gift-backdrop--lit' : ''}`}
        >
          {backdropReady && (
            <img
              key={isPortrait ? 'gift-portrait' : 'gift-landscape'}
              src={isPortrait ? GIFTBOX_BACKDROP_PORTRAIT_SRC : GIFTBOX_BACKDROP_SRC}
              alt=""
              referrerPolicy="no-referrer"
              className="ms-gift-backdrop-img"
              onError={() => setBackdropReady(false)}
            />
          )}
          <div className="ms-gift-backdrop-scrim" />
        </div>
      )}

      {showAtmosphere && (
        <AtmosphereLayer illuminated={isLidOpen && !shouldShowChildren} showPetals={true} />
      )}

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
              <div className="p6-title-ornament" aria-hidden="true">
                <span className="p6-ornament-line" />
                <svg viewBox="0 0 24 22" className="p6-ornament-heart" aria-hidden="true">
                  <defs>
                    <linearGradient id="p6-orn-heart-gold" x1="15%" y1="0%" x2="85%" y2="100%">
                      <stop offset="0%" stopColor="#FFF8E8" />
                      <stop offset="48%" stopColor="#F9D89C" />
                      <stop offset="100%" stopColor="#E296AA" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z"
                    fill="url(#p6-orn-heart-gold)"
                  />
                </svg>
                <span className="p6-ornament-line" />
              </div>
              {eyebrow && <p className="ms-gift-eyebrow">{eyebrow}</p>}
              {title && <h1 className="ms-gift-title">{title}</h1>}
            </div>
          )}

          {/* Centerpiece P Model 6 3D Romantic Gift Box */}
          <div className="ms-gift-box-slot">
            <div
              className="ms-box-wrapper"
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
            >
              {/* Soft Moonlight & Blossom Pink Volumetric Light Beam */}
              <div
                aria-hidden="true"
                className={`ms-box-magic-beam ${isLidOpen ? 'ms-box-magic-beam--active' : ''}`}
              />

              {/* Subtle Lavender-Blush Back Halo */}
              <div aria-hidden="true" className="p6-box-back-halo" />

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
                        boxShadow: `0 0 ${spark.size * 3.8}px ${spark.color}`,
                        '--spark-x': spark.x,
                        '--spark-y': spark.y,
                        '--spark-delay': spark.delay,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Levitating Keepsake Emblem Card Rising During Opening */}
              {stage === 'opening' && (
                <div aria-hidden="true" className="ms-rising-seal-card">
                  <div className="ms-rising-seal-badge">
                    {sealMonogram === 'PB' ? (
                      <PBHeartLogo
                        className="ms-pb-logo ms-pb-logo--card"
                        primaryColor="#FFF6E2"
                        accentColor="#F6C892"
                      />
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
                          const match = sealLabel.match(
                            /^(.*?)(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)$/u
                          );
                          if (!match) return sealLabel;
                          return (
                            <>
                              {match[1].trimEnd()}
                              <span
                                style={{
                                  letterSpacing: 0,
                                  fontStyle: 'normal',
                                  marginLeft: '0.18em',
                                }}
                              >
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
                    {/* Interior Glowing Blossom-Pearl Chamber */}
                    <div
                      className={`ms-box-interior-cavity ${
                        isLidOpen ? 'ms-box-interior-cavity--lit' : ''
                      }`}
                    />

                    {/* FRONT FACE (Twilight Plum-Indigo Velvet + Pearl-Blush Molding + Medallion) */}
                    <div className="ms-box-face p6-velvet-body ms-box-face--front">
                      <div className="p6-lid-cast-shadow" />
                      <div className="p6-face-molding" />
                      <div className="p6-corner-flourish p6-corner-flourish--tl" />
                      <div className="p6-corner-flourish p6-corner-flourish--tr" />
                      <div className="p6-corner-flourish p6-corner-flourish--bl" />
                      <div className="p6-corner-flourish p6-corner-flourish--br" />
                      <div className="ms-box-inner-rim" />
                      <div
                        className={`ms-ribbon-band-v p6-satin-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      {sealMonogram === 'PB' && (
                        <div className="p6-face-medallion" aria-hidden="true">
                          <span className="p6-medallion-ring" />
                          <PBHeartLogo
                            className="ms-pb-logo ms-pb-logo--box"
                            primaryColor="#FFF6E2"
                            accentColor="#F6C892"
                            outerStrokeWidth={4.5}
                          />
                        </div>
                      )}
                      <div className="p6-box-foot-trim" />
                    </div>

                    {/* BACK FACE */}
                    <div className="ms-box-face p6-velvet-body ms-box-face--back">
                      <div className="p6-face-molding" />
                      <div
                        className={`ms-ribbon-band-v p6-satin-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      <div className="p6-box-foot-trim" />
                    </div>

                    {/* LEFT FACE */}
                    <div className="ms-box-face p6-velvet-body ms-box-face--left">
                      <div className="p6-lid-cast-shadow" />
                      <div className="p6-face-molding" />
                      <div className="ms-box-inner-rim" />
                      <div
                        className={`ms-ribbon-band-v p6-satin-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      <div className="p6-box-foot-trim" />
                    </div>

                    {/* RIGHT FACE */}
                    <div className="ms-box-face p6-velvet-body ms-box-face--right">
                      <div className="p6-lid-cast-shadow" />
                      <div className="p6-face-molding" />
                      <div className="p6-corner-flourish p6-corner-flourish--tl" />
                      <div className="p6-corner-flourish p6-corner-flourish--tr" />
                      <div className="p6-corner-flourish p6-corner-flourish--bl" />
                      <div className="p6-corner-flourish p6-corner-flourish--br" />
                      <div className="ms-box-inner-rim" />
                      <div
                        className={`ms-ribbon-band-v p6-satin-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
                      {sealMonogram === 'PB' && (
                        <div className="p6-face-medallion" aria-hidden="true">
                          <span className="p6-medallion-ring" />
                          <PBHeartLogo
                            className="ms-pb-logo ms-pb-logo--box"
                            primaryColor="#FFF6E2"
                            accentColor="#F6C892"
                            outerStrokeWidth={4.5}
                          />
                        </div>
                      )}
                      <div className="p6-box-foot-trim" />
                    </div>

                    {/* BOTTOM FACE */}
                    <div className="ms-box-face ms-box-face--bottom" />

                    {/* Sculpted Pearl-Rimmed Plinth Base */}
                    <div className="p6-plinth-skirt" aria-hidden="true" />

                    {/* HINGED 3D ORCHID-PLUM VELVET LID */}
                    <div
                      className={`ms-lid-hinge ${
                        isLidOpen
                          ? 'ms-lid-hinge--open'
                          : stage === 'untying'
                            ? 'ms-lid-hinge--untying'
                            : 'ms-lid-hinge--closed'
                      }`}
                    >
                      <div className="ms-lid-face p6-velvet-lid ms-lid-face--front">
                        <div
                          className={`ms-ribbon-band-lid-v p6-satin-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                        <div className="p6-lid-pearl-flange" />
                      </div>

                      <div className="ms-lid-face p6-velvet-lid ms-lid-face--back">
                        <div
                          className={`ms-ribbon-band-lid-v p6-satin-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                        <div className="p6-lid-pearl-flange" />
                      </div>

                      <div className="ms-lid-face p6-velvet-lid ms-lid-face--left">
                        <div
                          className={`ms-ribbon-band-lid-v p6-satin-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                        <div className="p6-lid-pearl-flange" />
                      </div>

                      <div className="ms-lid-face p6-velvet-lid ms-lid-face--right">
                        <div
                          className={`ms-ribbon-band-lid-v p6-satin-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                        <div className="p6-lid-pearl-flange" />
                      </div>

                      <div className="ms-lid-face p6-velvet-lid p6-velvet-lid--top ms-lid-face--top">
                        <div className="p6-lid-top-border" />
                        <div
                          className={`ms-ribbon-band-lid-v p6-satin-vertical ${
                            isUntied ? 'ms-ribbon-band-lid-v--loose' : ''
                          }`}
                        />
                        <div
                          className={`ms-ribbon-band-lid-h p6-satin-horizontal ${
                            isUntied ? 'ms-ribbon-band-lid-h--loose' : ''
                          }`}
                        />
                      </div>

                      <div className="ms-lid-face ms-lid-face--underside" />

                      {/* SCULPTED 2-LOOP ROMANTIC SILK BOW (Clean, Plush, No 4-Petal Stack) */}
                      <div className={`ms-bow-stage ${isUntied ? 'ms-bow-untied' : ''}`}>
                        <RomanticSilkBowDefs />

                        {/* Soft contact shadow anchored right below bow onto lid */}
                        <div className="p6-bow-contact-shadow" aria-hidden="true" />

                        {/* Flowing Left Swallowtail Streamer */}
                        <div className="ms-bow-tail ms-bow-tail--left">
                          <svg viewBox="0 0 64 176" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M25 2 C21 38, 13 78, 5 162 L28 134 L50 168 C52 94, 49 44, 42 2 Z"
                              fill="url(#p6-tail-silk-l)"
                              stroke="rgba(255, 242, 212, 0.52)"
                              strokeWidth="0.85"
                            />
                            <path
                              d="M25 2 C21 38, 13 78, 5 162 L28 134 L50 168 C52 94, 49 44, 42 2 Z"
                              fill="url(#p6-silk-weave)"
                            />
                            <path
                              d="M31 8 C26 48, 20 92, 15 142"
                              stroke="#FFF8E8"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.55"
                            />
                            <path
                              d="M39 10 C41 56, 42 100, 41 146"
                              stroke="#6A574B"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.42"
                            />
                            <path
                              d="M25 2 C21 38, 13 78, 5 162 L28 134 L50 168 C52 94, 49 44, 42 2 Z"
                              fill="url(#p6-tail-shadow)"
                            />
                          </svg>
                        </div>

                        {/* Flowing Right Swallowtail Streamer */}
                        <div className="ms-bow-tail ms-bow-tail--right">
                          <svg viewBox="0 0 64 176" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M22 2 C15 44, 12 94, 14 168 L36 134 L59 162 C51 78, 43 38, 39 2 Z"
                              fill="url(#p6-tail-silk-r)"
                              stroke="rgba(255, 242, 212, 0.52)"
                              strokeWidth="0.85"
                            />
                            <path
                              d="M22 2 C15 44, 12 94, 14 168 L36 134 L59 162 C51 78, 43 38, 39 2 Z"
                              fill="url(#p6-silk-weave)"
                            />
                            <path
                              d="M33 8 C38 48, 44 92, 49 142"
                              stroke="#FFF8E8"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.55"
                            />
                            <path
                              d="M25 10 C23 56, 22 100, 23 146"
                              stroke="#6A574B"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.42"
                            />
                            <path
                              d="M22 2 C15 44, 12 94, 14 168 L36 134 L59 162 C51 78, 43 38, 39 2 Z"
                              fill="url(#p6-tail-shadow)"
                            />
                          </svg>
                        </div>

                        {/* Graceful Left Sweeping Silk Wing */}
                        <div className="ms-bow-loop ms-bow-loop--left">
                          <svg viewBox="0 0 156 90" className="ms-bow-svg" aria-hidden="true">
                            {/* Curved back wall of the bow loop */}
                            <path
                              d="M150 56 C122 18, 66 5, 28 16 C8 22, 3 44, 16 62 C32 82, 84 82, 148 64 Z"
                              fill="url(#p6-wing-back-l)"
                              stroke="rgba(255, 240, 206, 0.46)"
                              strokeWidth="0.8"
                            />
                            {/* Soft shaded inner loop hollow */}
                            <path
                              d="M142 58 C108 72, 50 74, 24 56 C13 48, 16 30, 35 25 C64 18, 108 36, 144 54 Z"
                              fill="url(#p6-wing-hollow-l)"
                            />
                            {/* Front rolled silk fold returning gracefully to the waist knot */}
                            <path
                              d="M150 52 C126 16, 68 4, 28 15 C6 22, 2 47, 17 65 C34 84, 92 84, 149 66 C132 61, 98 58, 68 58 C38 58, 25 49, 30 37 C35 25, 76 28, 150 56 Z"
                              fill="url(#p6-wing-front-l)"
                              stroke="rgba(255, 248, 252, 0.5)"
                              strokeWidth="0.85"
                            />
                            <path
                              d="M150 52 C126 16, 68 4, 28 15 C6 22, 2 47, 17 65 C34 84, 92 84, 149 66 C132 61, 98 58, 68 58 C38 58, 25 49, 30 37 C35 25, 76 28, 150 56 Z"
                              fill="url(#p6-silk-weave)"
                            />
                            {/* Soft crest specular highlight */}
                            <path
                              d="M142 49 C114 20, 64 11, 32 19 C17 23, 13 36, 20 46 C32 30, 74 22, 142 52 Z"
                              fill="url(#p6-silk-sheen)"
                            />
                            {/* Delicate tucked tension pleats entering the knot */}
                            <path
                              d="M148 53 Q125 47 104 46 M148 59 Q124 60 100 62"
                              stroke="#6A574B"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.54"
                            />
                          </svg>
                        </div>

                        {/* Graceful Right Sweeping Silk Wing */}
                        <div className="ms-bow-loop ms-bow-loop--right">
                          <svg viewBox="0 0 156 90" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M6 56 C34 18, 90 5, 128 16 C148 22, 153 44, 140 62 C124 82, 72 82, 8 64 Z"
                              fill="url(#p6-wing-back-r)"
                              stroke="rgba(255, 240, 206, 0.46)"
                              strokeWidth="0.8"
                            />
                            <path
                              d="M14 58 C48 72, 106 74, 132 56 C143 48, 140 30, 121 25 C92 18, 48 36, 12 54 Z"
                              fill="url(#p6-wing-hollow-r)"
                            />
                            <path
                              d="M6 52 C30 16, 88 4, 128 15 C150 22, 154 47, 139 65 C122 84, 64 84, 7 66 C24 61, 58 58, 88 58 C118 58, 131 49, 126 37 C121 25, 80 28, 6 56 Z"
                              fill="url(#p6-wing-front-r)"
                              stroke="rgba(255, 248, 252, 0.5)"
                              strokeWidth="0.85"
                            />
                            <path
                              d="M6 52 C30 16, 88 4, 128 15 C150 22, 154 47, 139 65 C122 84, 64 84, 7 66 C24 61, 58 58, 88 58 C118 58, 131 49, 126 37 C121 25, 80 28, 6 56 Z"
                              fill="url(#p6-silk-weave)"
                            />
                            <path
                              d="M14 49 C42 20, 92 11, 124 19 C139 23, 143 36, 136 46 C124 30, 82 22, 14 52 Z"
                              fill="url(#p6-silk-sheen)"
                            />
                            <path
                              d="M8 53 Q31 47 52 46 M8 59 Q32 60 56 62"
                              stroke="#6A574B"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.54"
                            />
                          </svg>
                        </div>

                        {/* Pillowy Silk Wrap Knot with Luminous Moonlight Pearl Center */}
                        <div className="ms-bow-knot">
                          <svg viewBox="0 0 60 54" className="ms-bow-svg" aria-hidden="true">
                            <rect
                              x="13"
                              y="5"
                              width="34"
                              height="44"
                              rx="14"
                              fill="url(#p6-knot-silk)"
                              stroke="rgba(255, 244, 250, 0.52)"
                              strokeWidth="0.85"
                            />
                            <g clipPath="url(#p6-knot-pill-clip)">
                              <rect x="10" y="0" width="40" height="54" fill="url(#p6-silk-weave)" />
                              {/* Soft diagonal draped satin wrap */}
                              <path
                                d="M10 18 Q30 28 50 14"
                                stroke="#6A574B"
                                strokeWidth="1.3"
                                fill="none"
                                opacity="0.42"
                              />
                              <path
                                d="M10 34 Q30 26 50 38"
                                stroke="#6A574B"
                                strokeWidth="1.2"
                                fill="none"
                                opacity="0.38"
                              />
                              <ellipse
                                cx="30"
                                cy="14"
                                rx="12"
                                ry="5"
                                fill="#FFF9EC"
                                opacity="0.42"
                              />
                            </g>
                            {/* Delicate luminous pearl centerpiece brooch */}
                            <circle
                              cx="30"
                              cy="27"
                              r="6.2"
                              fill="url(#p6-pearl-gem)"
                              stroke="rgba(255, 250, 253, 0.85)"
                              strokeWidth="0.8"
                            />
                            <circle cx="28" cy="25" r="1.8" fill="#FFFFFF" opacity="0.85" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grounded Twilight Shadow & Soft Blush Glow */}
              <div
                aria-hidden="true"
                className={`ms-pedestal-shadow ${isLidOpen ? 'ms-pedestal-shadow--lit' : ''}`}
              />
            </div>
          </div>

          {/* Invitation Copy & Jewelled Blossom-Pearl Clasp Button */}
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
                      <PBHeartLogo
                        className="ms-pb-logo ms-pb-logo--button"
                        primaryColor="#FFF6E2"
                        accentColor="#F6C892"
                        outerStrokeWidth={5.8}
                      />
                    ) : (
                      sealMonogram
                    )}
                  </span>
                  <span className="p6-open-button-text">{buttonLabel}</span>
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
