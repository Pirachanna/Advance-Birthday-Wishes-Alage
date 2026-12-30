import { useEffect, useRef, useState } from 'react';
import AtmosphereLayer from './AtmosphereLayer.jsx';
import PBHeartLogo from '../PBHeartLogo.tsx';
import { playBoxRevealChime, playRibbonChime } from './giftChime.js';
import GIFTBOX_BACKDROP_SRC from '../../assets/images/emerald_bg_landscape.jpg';
import GIFTBOX_BACKDROP_PORTRAIT_SRC from '../../assets/images/emerald_bg_portrait.jpg';
import './GiftBox.css';

const RISING_SPARKLES = [
  { x: '-162px', y: '-184px', size: 4.5, delay: '0.04s', color: '#FFF8E6' },
  { x: '146px', y: '-198px', size: 4, delay: '0.1s', color: '#F5D384' },
  { x: '-84px', y: '-248px', size: 5.5, delay: '0.16s', color: '#7EF5D6' },
  { x: '78px', y: '-230px', size: 4, delay: '0.08s', color: '#FFFFFF' },
  { x: '-20px', y: '-274px', size: 5, delay: '0.2s', color: '#F9E1A2' },
  { x: '30px', y: '-190px', size: 3.5, delay: '0.14s', color: '#D4FDF1' },
  { x: '-120px', y: '-148px', size: 4, delay: '0.26s', color: '#5AE2BF' },
  { x: '124px', y: '-156px', size: 4, delay: '0.2s', color: '#F4CE7A' },
  { x: '-48px', y: '-210px', size: 3.5, delay: '0.28s', color: '#FFFDF5' },
  { x: '56px', y: '-256px', size: 4.5, delay: '0.22s', color: '#9AF8DF' },
  { x: '-168px', y: '-130px', size: 3, delay: '0.32s', color: '#FFE7AE' },
  { x: '164px', y: '-136px', size: 3.5, delay: '0.28s', color: '#6CECC9' },
  { x: '0px', y: '-220px', size: 4, delay: '0.12s', color: '#FFF9EC' },
  { x: '-102px', y: '-264px', size: 3, delay: '0.24s', color: '#F7DA96' },
];

function renderIsolatedEmoji(text) {
  if (!text) return text;
  const match = text.match(
    /^(.*?)(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)$/u
  );
  if (!match) return text;
  return (
    <>
      {match[1]}
      <span style={{ letterSpacing: 0, fontStyle: 'normal' }}>{match[2]}</span>
    </>
  );
}

/**
 * Shared SVG gradient definitions for the remodeled 4-loop couture champagne-gold
 * & aurora-jade silk rosette bow crowned with an emerald-cut diamond baguette brooch.
 */
function EmeraldCoutureBowDefs() {
  return (
    <svg width="0" height="0" className="ec-svg-defs" aria-hidden="true">
      <defs>
        <pattern id="ec-silk-rib" width="4" height="4" patternUnits="userSpaceOnUse">
          <path
            d="M0 2 H4"
            stroke="#FFF8E2"
            strokeWidth="0.32"
            strokeOpacity="0.16"
          />
          <path
            d="M2 0 V4"
            stroke="#06221A"
            strokeWidth="0.22"
            strokeOpacity="0.12"
          />
        </pattern>

        {/* Primary champagne-gold silk front wings */}
        <linearGradient id="ec-wing-front-l" x1="8%" y1="6%" x2="92%" y2="96%">
          <stop offset="0%" stopColor="#FFFBEF" />
          <stop offset="22%" stopColor="#FAE4AD" />
          <stop offset="56%" stopColor="#CFA049" />
          <stop offset="84%" stopColor="#815C20" />
          <stop offset="100%" stopColor="#3B290C" />
        </linearGradient>
        <linearGradient id="ec-wing-front-r" x1="92%" y1="6%" x2="8%" y2="96%">
          <stop offset="0%" stopColor="#FFFBEF" />
          <stop offset="22%" stopColor="#F9E0A4" />
          <stop offset="56%" stopColor="#C89942" />
          <stop offset="84%" stopColor="#7A561C" />
          <stop offset="100%" stopColor="#36250A" />
        </linearGradient>

        {/* Secondary upper-diagonal aurora-jade & gold-trimmed couture wings */}
        <linearGradient id="ec-wing-upper-l" x1="6%" y1="0%" x2="94%" y2="100%">
          <stop offset="0%" stopColor="#F6E0AA" />
          <stop offset="32%" stopColor="#2A9E81" />
          <stop offset="72%" stopColor="#0C4A3B" />
          <stop offset="100%" stopColor="#041E18" />
        </linearGradient>
        <linearGradient id="ec-wing-upper-r" x1="94%" y1="0%" x2="6%" y2="100%">
          <stop offset="0%" stopColor="#F6E0AA" />
          <stop offset="32%" stopColor="#269277" />
          <stop offset="72%" stopColor="#0B4335" />
          <stop offset="100%" stopColor="#041A15" />
        </linearGradient>

        <linearGradient id="ec-wing-hollow" x1="0%" y1="15%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#3D2B0D" />
          <stop offset="50%" stopColor="#1E1405" />
          <stop offset="100%" stopColor="#0C0802" />
        </linearGradient>

        {/* Specular champagne sheen */}
        <linearGradient id="ec-silk-sheen" x1="0%" y1="0%" x2="100%" y2="70%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity="0.95" />
          <stop offset="44%" stopColor="#FAE1A2" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#9A7128" stopOpacity="0" />
        </linearGradient>

        {/* Flowing swallowtail champagne-gold streamers */}
        <linearGradient id="ec-tail-gold-l" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4A3410" />
          <stop offset="16%" stopColor="#C8963E" />
          <stop offset="48%" stopColor="#FFF3CE" />
          <stop offset="82%" stopColor="#B68432" />
          <stop offset="100%" stopColor="#3D2A0C" />
        </linearGradient>
        <linearGradient id="ec-tail-gold-r" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3D2A0C" />
          <stop offset="16%" stopColor="#B68432" />
          <stop offset="48%" stopColor="#FFF3CE" />
          <stop offset="82%" stopColor="#C8963E" />
          <stop offset="100%" stopColor="#4A3410" />
        </linearGradient>
        <linearGradient id="ec-tail-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#041813" stopOpacity="0.86" />
          <stop offset="28%" stopColor="#0A2A22" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#0A2A22" stopOpacity="0" />
        </linearGradient>

        {/* Knot & emerald-cut gemstone baguette brooch */}
        <linearGradient id="ec-knot-gold" x1="8%" y1="0%" x2="92%" y2="100%">
          <stop offset="0%" stopColor="#523A12" />
          <stop offset="26%" stopColor="#D6A64C" />
          <stop offset="50%" stopColor="#FFF8E2" />
          <stop offset="76%" stopColor="#B88630" />
          <stop offset="100%" stopColor="#3B290C" />
        </linearGradient>
        <linearGradient id="ec-emerald-gem" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#E4FFF7" />
          <stop offset="24%" stopColor="#6AF0CE" />
          <stop offset="58%" stopColor="#128A6D" />
          <stop offset="100%" stopColor="#042E24" />
        </linearGradient>
        <linearGradient id="ec-bezel-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFBEF" />
          <stop offset="48%" stopColor="#F0C76B" />
          <stop offset="100%" stopColor="#8E6520" />
        </linearGradient>
        <clipPath id="ec-knot-clip">
          <rect x="13" y="6" width="38" height="44" rx="10" />
        </clipPath>
      </defs>
    </svg>
  );
}

/**
 * Remodeled Emerald Velvet & Champagne-Gold Atelier Heirloom Jewel Trunk.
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
  onStageChange = undefined,
  onOpenComplete = undefined,
  children = null,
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

    // Stage 2: Untie 4-loop champagne-gold silk rosette bow & twin bridle straps
    updateStage('untying');
    playRibbonChime(enableSound);

    // Stage 3: Lift & hinge open the emerald velvet heirloom trunk lid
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
    ? 'rotateX(-18deg) rotateY(-20deg) translateY(22px)'
    : stage === 'untying'
      ? 'rotateX(-15deg) rotateY(-24deg) translateY(4px)'
      : `rotateX(${-16 + tilt.x}deg) rotateY(${-27 + tilt.y}deg)`;

  const stageCaption =
    stage === 'closed'
      ? invitationText
      : stage === 'untying'
        ? untyingText
        : openingText;

  const shouldShowChildren = stage === 'opened' && Boolean(children);

  return (
    <div className="ms-gift-root ec-gift-root">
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
              <div className="ec-title-ornament" aria-hidden="true">
                <span className="ec-ornament-line" />
                <span className="ec-ornament-pip" />
                <svg viewBox="0 0 24 22" className="ec-ornament-heart" aria-hidden="true">
                  <defs>
                    <linearGradient id="ec-orn-heart-grad" x1="15%" y1="0%" x2="85%" y2="100%">
                      <stop offset="0%" stopColor="#FFFDF4" />
                      <stop offset="44%" stopColor="#72F2D2" />
                      <stop offset="100%" stopColor="#149173" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z"
                    fill="url(#ec-orn-heart-grad)"
                    stroke="#FAE2A4"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="ec-ornament-pip" />
                <span className="ec-ornament-line ec-ornament-line--r" />
              </div>
              {eyebrow && <p className="ms-gift-eyebrow">{eyebrow}</p>}
              {title && <h1 className="ms-gift-title">{renderIsolatedEmoji(title)}</h1>}
            </div>
          )}

          {/* Remodeled Centerpiece 3D Emerald Velvet Heirloom Jewel Trunk */}
          <div className="ms-gift-box-slot">
            <div
              className="ms-box-wrapper"
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
            >
              {/* Luminous Champagne-Gold & Aurora-Mint Volumetric Light Burst */}
              <div
                aria-hidden="true"
                className={`ms-box-magic-beam ${isLidOpen ? 'ms-box-magic-beam--active' : ''}`}
              />

              {/* Soft Emerald Aura Behind the Trunk */}
              <div aria-hidden="true" className="ec-box-back-halo" />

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

              {/* Levitating Octagonal Chamfered Emerald & Gold Keepsake Card */}
              {stage === 'opening' && (
                <div aria-hidden="true" className="ec-rising-card-shell">
                  <div className="ms-rising-seal-card">
                    <span className="ec-card-inner-border" />
                    <span className="ec-card-heart ec-card-heart--l" aria-hidden="true">
                      <svg viewBox="0 0 24 22">
                        <path d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z" />
                      </svg>
                    </span>
                    <span className="ec-card-heart ec-card-heart--r" aria-hidden="true">
                      <svg viewBox="0 0 24 22">
                        <path d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z" />
                      </svg>
                    </span>
                    <div className="ms-rising-seal-badge">
                      {sealMonogram === 'PB' ? (
                        <PBHeartLogo
                          className="ms-pb-logo ms-pb-logo--card"
                          primaryColor="#F3FFF9"
                          accentColor="#F2CA74"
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
                </div>
              )}

              {/* Interactive 3D Emerald Velvet Trunk Stage */}
              <div
                role={isClosed ? 'button' : undefined}
                tabIndex={isClosed ? 0 : -1}
                aria-label={isClosed ? 'Unwrap the emerald velvet gift trunk' : undefined}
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
                    {/* Interior Glowing Aurora-Mint & Champagne Chamber */}
                    <div
                      className={`ms-box-interior-cavity ${
                        isLidOpen ? 'ms-box-interior-cavity--lit' : ''
                      }`}
                    />

                    {/* FRONT FACE */}
                    <div className="ms-box-face ec-velvet-body ms-box-face--front">
                      <div className="ec-fluted-weave" />
                      <div className="ec-lid-cast-shadow" />
                      <div className="ec-velvet-sheen" />
                      <div className="ec-brass-pillar ec-brass-pillar--l" />
                      <div className="ec-brass-pillar ec-brass-pillar--r" />
                      <div className="ec-face-inset-frame" />
                      {/* Twin parallel champagne-gold couture straps */}
                      <div
                        className={`ec-strap-pair-v ${isUntied ? 'ec-strap-pair-v--loose' : ''}`}
                      >
                        <span className="ec-strap-band" />
                        <span className="ec-strap-band" />
                      </div>
                      {sealMonogram === 'PB' && (
                        <div className="ec-oct-medallion" aria-hidden="true">
                          <div className="ec-oct-medallion-inner">
                            <PBHeartLogo
                              className="ms-pb-logo ms-pb-logo--box"
                              primaryColor="#F3FFF9"
                              accentColor="#F2CA74"
                              outerStrokeWidth={4.2}
                            />
                          </div>
                        </div>
                      )}
                      <div className="ec-trunk-foot-bar" />
                    </div>

                    {/* BACK FACE */}
                    <div className="ms-box-face ec-velvet-body ms-box-face--back">
                      <div className="ec-fluted-weave" />
                      <div className="ec-brass-pillar ec-brass-pillar--l" />
                      <div className="ec-brass-pillar ec-brass-pillar--r" />
                      <div className="ec-face-inset-frame" />
                      <div
                        className={`ec-strap-pair-v ${isUntied ? 'ec-strap-pair-v--loose' : ''}`}
                      >
                        <span className="ec-strap-band" />
                        <span className="ec-strap-band" />
                      </div>
                      <div className="ec-trunk-foot-bar" />
                    </div>

                    {/* LEFT FACE */}
                    <div className="ms-box-face ec-velvet-body ms-box-face--left">
                      <div className="ec-fluted-weave" />
                      <div className="ec-lid-cast-shadow" />
                      <div className="ec-velvet-sheen ec-velvet-sheen--delayed" />
                      <div className="ec-brass-pillar ec-brass-pillar--l" />
                      <div className="ec-brass-pillar ec-brass-pillar--r" />
                      <div className="ec-face-inset-frame" />
                      <div className="ec-side-ring-handle" aria-hidden="true">
                        <span className="ec-ring-mount" />
                        <span className="ec-ring-loop" />
                      </div>
                      <div className="ec-trunk-foot-bar" />
                    </div>

                    {/* RIGHT FACE */}
                    <div className="ms-box-face ec-velvet-body ms-box-face--right">
                      <div className="ec-fluted-weave" />
                      <div className="ec-lid-cast-shadow" />
                      <div className="ec-brass-pillar ec-brass-pillar--l" />
                      <div className="ec-brass-pillar ec-brass-pillar--r" />
                      <div className="ec-face-inset-frame" />
                      <div className="ec-side-ring-handle" aria-hidden="true">
                        <span className="ec-ring-mount" />
                        <span className="ec-ring-loop" />
                      </div>
                      <div className="ec-trunk-foot-bar" />
                    </div>

                    {/* BOTTOM FACE */}
                    <div className="ms-box-face ms-box-face--bottom" />

                    {/* Stepped Champagne-Gold & Obsidian-Emerald Plinth */}
                    <div className="ec-plinth-skirt" aria-hidden="true" />

                    {/* HINGED 3D BEVELED TRUNK LID */}
                    <div
                      className={`ms-lid-hinge ${
                        isLidOpen
                          ? 'ms-lid-hinge--open'
                          : stage === 'untying'
                            ? 'ms-lid-hinge--untying'
                            : 'ms-lid-hinge--closed'
                      }`}
                    >
                      <div className="ms-lid-face ec-velvet-lid ms-lid-face--front">
                        <div className="ec-lid-brass-cap ec-lid-brass-cap--l" />
                        <div className="ec-lid-brass-cap ec-lid-brass-cap--r" />
                        <div
                          className={`ec-strap-pair-lid-v ${
                            isUntied ? 'ec-strap-pair-lid-v--loose' : ''
                          }`}
                        >
                          <span className="ec-strap-band" />
                          <span className="ec-strap-band" />
                        </div>
                        <div className="ec-lid-gold-flange" />
                        {/* Jewel trunk brass latch buckle with emerald-and-gold heart gem */}
                        <div className="ec-trunk-latch" aria-hidden="true">
                          <svg viewBox="0 0 24 22" className="ec-trunk-latch-heart" aria-hidden="true">
                            <path
                              d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z"
                              fill="url(#ec-emerald-gem)"
                              stroke="#FFF7DE"
                              strokeWidth="1.6"
                            />
                            <path
                              d="M7.1 6.2 C8 4.8, 9.5 4.4, 10.6 5"
                              stroke="#FFFFFF"
                              strokeWidth="1.35"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.82"
                            />
                          </svg>
                        </div>
                      </div>
                      <div className="ms-lid-face ec-velvet-lid ms-lid-face--back">
                        <div className="ec-lid-brass-cap ec-lid-brass-cap--l" />
                        <div className="ec-lid-brass-cap ec-lid-brass-cap--r" />
                        <div
                          className={`ec-strap-pair-lid-v ${
                            isUntied ? 'ec-strap-pair-lid-v--loose' : ''
                          }`}
                        >
                          <span className="ec-strap-band" />
                          <span className="ec-strap-band" />
                        </div>
                        <div className="ec-lid-gold-flange" />
                      </div>
                      <div className="ms-lid-face ec-velvet-lid ms-lid-face--left">
                        <div className="ec-lid-brass-cap ec-lid-brass-cap--l" />
                        <div className="ec-lid-brass-cap ec-lid-brass-cap--r" />
                        <div className="ec-lid-gold-flange" />
                      </div>
                      <div className="ms-lid-face ec-velvet-lid ms-lid-face--right">
                        <div className="ec-lid-brass-cap ec-lid-brass-cap--l" />
                        <div className="ec-lid-brass-cap ec-lid-brass-cap--r" />
                        <div className="ec-lid-gold-flange" />
                      </div>
                      <div className="ms-lid-face ec-velvet-lid ec-velvet-lid--top ms-lid-face--top">
                        <div className="ec-lid-top-outer" />
                        <div className="ec-lid-top-inner" />
                        <div
                          className={`ec-strap-pair-lid-v ${
                            isUntied ? 'ec-strap-pair-lid-v--loose' : ''
                          }`}
                        >
                          <span className="ec-strap-band" />
                          <span className="ec-strap-band" />
                        </div>
                        <div
                          className={`ec-strap-lid-h ${isUntied ? 'ec-strap-lid-h--loose' : ''}`}
                        />
                      </div>
                      <div className="ms-lid-face ms-lid-face--underside" />

                      {/* REMODELED 4-LOOP COUTURE ROSETTE BOW WITH EMERALD BAGUETTE BROOCH */}
                      <div className={`ms-bow-stage ${isUntied ? 'ms-bow-untied' : ''}`}>
                        <EmeraldCoutureBowDefs />
                        <div className="ec-bow-contact-shadow" aria-hidden="true" />

                        {/* Flowing Left Swallowtail Streamer */}
                        <div className="ms-bow-tail ms-bow-tail--left">
                          <svg viewBox="0 0 64 176" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M25 2 C17 44, 9 88, 2 166 L28 136 L52 170 C54 96, 49 44, 42 2 Z"
                              fill="url(#ec-tail-gold-l)"
                              stroke="rgba(255, 246, 214, 0.7)"
                              strokeWidth="0.9"
                            />
                            <path
                              d="M25 2 C17 44, 9 88, 2 166 L28 136 L52 170 C54 96, 49 44, 42 2 Z"
                              fill="url(#ec-silk-rib)"
                            />
                            <path
                              d="M31 8 C26 48, 20 92, 14 142"
                              stroke="#FFFDF4"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.58"
                            />
                            <path
                              d="M25 2 C24 14, 21 26, 19 38 L45 38 C44 24, 43 12, 42 2 Z"
                              fill="url(#ec-tail-shadow)"
                            />
                          </svg>
                        </div>

                        {/* Flowing Right Swallowtail Streamer */}
                        <div className="ms-bow-tail ms-bow-tail--right">
                          <svg viewBox="0 0 64 176" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M22 2 C15 44, 10 96, 12 170 L36 136 L62 166 C55 88, 47 44, 39 2 Z"
                              fill="url(#ec-tail-gold-r)"
                              stroke="rgba(255, 246, 214, 0.7)"
                              strokeWidth="0.9"
                            />
                            <path
                              d="M22 2 C15 44, 10 96, 12 170 L36 136 L62 166 C55 88, 47 44, 39 2 Z"
                              fill="url(#ec-silk-rib)"
                            />
                            <path
                              d="M33 8 C38 48, 44 92, 50 142"
                              stroke="#FFFDF4"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.58"
                            />
                            <path
                              d="M22 2 C21 12, 20 24, 19 38 L45 38 C43 26, 40 14, 39 2 Z"
                              fill="url(#ec-tail-shadow)"
                            />
                          </svg>
                        </div>

                        {/* Upper-Back Diagonal Aurora-Jade Wing Left */}
                        <div className="ec-bow-backloop ec-bow-backloop--left">
                          <svg viewBox="0 0 132 82" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M126 68 C108 16, 62 2, 26 14 C8 20, 4 40, 20 56 C40 74, 86 76, 126 68 Z"
                              fill="url(#ec-wing-upper-l)"
                              stroke="rgba(248, 224, 164, 0.74)"
                              strokeWidth="1.15"
                            />
                            <path
                              d="M126 68 C108 16, 62 2, 26 14 C8 20, 4 40, 20 56 C40 74, 86 76, 126 68 Z"
                              fill="url(#ec-silk-rib)"
                            />
                            <path
                              d="M118 56 C96 22, 58 12, 30 22"
                              stroke="#D8FFF2"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.48"
                            />
                          </svg>
                        </div>

                        {/* Upper-Back Diagonal Aurora-Jade Wing Right */}
                        <div className="ec-bow-backloop ec-bow-backloop--right">
                          <svg viewBox="0 0 132 82" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M6 68 C24 16, 70 2, 106 14 C124 20, 128 40, 112 56 C92 74, 46 76, 6 68 Z"
                              fill="url(#ec-wing-upper-r)"
                              stroke="rgba(248, 224, 164, 0.74)"
                              strokeWidth="1.15"
                            />
                            <path
                              d="M6 68 C24 16, 70 2, 106 14 C124 20, 128 40, 112 56 C92 74, 46 76, 6 68 Z"
                              fill="url(#ec-silk-rib)"
                            />
                            <path
                              d="M14 56 C36 22, 74 12, 102 22"
                              stroke="#D8FFF2"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.48"
                            />
                          </svg>
                        </div>

                        {/* Front Sweeping Champagne-Gold Silk Wing Left */}
                        <div className="ms-bow-loop ms-bow-loop--left">
                          <svg viewBox="0 0 156 90" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M148 56 C118 70, 52 76, 22 56 C10 48, 16 28, 38 24 C66 18, 108 36, 146 52 Z"
                              fill="url(#ec-wing-hollow)"
                            />
                            <path
                              d="M150 52 C126 16, 68 4, 28 15 C6 22, 2 47, 17 65 C34 84, 92 84, 149 66 C132 61, 98 58, 68 58 C38 58, 25 49, 30 37 C35 25, 76 28, 150 56 Z"
                              fill="url(#ec-wing-front-l)"
                              stroke="rgba(255, 248, 222, 0.72)"
                              strokeWidth="0.95"
                            />
                            <path
                              d="M150 52 C126 16, 68 4, 28 15 C6 22, 2 47, 17 65 C34 84, 92 84, 149 66 C132 61, 98 58, 68 58 C38 58, 25 49, 30 37 C35 25, 76 28, 150 56 Z"
                              fill="url(#ec-silk-rib)"
                            />
                            <path
                              d="M142 49 C114 20, 64 11, 32 19 C17 23, 13 36, 20 46 C32 30, 74 22, 142 52 Z"
                              fill="url(#ec-silk-sheen)"
                            />
                          </svg>
                        </div>

                        {/* Front Sweeping Champagne-Gold Silk Wing Right */}
                        <div className="ms-bow-loop ms-bow-loop--right">
                          <svg viewBox="0 0 156 90" className="ms-bow-svg" aria-hidden="true">
                            <path
                              d="M8 56 C38 70, 104 76, 134 56 C146 48, 140 28, 118 24 C90 18, 48 36, 10 52 Z"
                              fill="url(#ec-wing-hollow)"
                            />
                            <path
                              d="M6 52 C30 16, 88 4, 128 15 C150 22, 154 47, 139 65 C122 84, 64 84, 7 66 C24 61, 58 58, 88 58 C118 58, 131 49, 126 37 C121 25, 80 28, 6 56 Z"
                              fill="url(#ec-wing-front-r)"
                              stroke="rgba(255, 248, 222, 0.72)"
                              strokeWidth="0.95"
                            />
                            <path
                              d="M6 52 C30 16, 88 4, 128 15 C150 22, 154 47, 139 65 C122 84, 64 84, 7 66 C24 61, 58 58, 88 58 C118 58, 131 49, 126 37 C121 25, 80 28, 6 56 Z"
                              fill="url(#ec-silk-rib)"
                            />
                            <path
                              d="M14 49 C42 20, 92 11, 124 19 C139 23, 143 36, 136 46 C124 30, 82 22, 14 52 Z"
                              fill="url(#ec-silk-sheen)"
                            />
                          </svg>
                        </div>

                        {/* Center Knot with Faceted Emerald-Cut Baguette Brooch */}
                        <div className="ms-bow-knot">
                          <svg viewBox="0 0 64 56" className="ms-bow-svg" aria-hidden="true">
                            <rect
                              x="13"
                              y="6"
                              width="38"
                              height="44"
                              rx="10"
                              fill="url(#ec-knot-gold)"
                              stroke="rgba(255, 248, 222, 0.8)"
                              strokeWidth="1"
                            />
                            <g clipPath="url(#ec-knot-clip)">
                              <rect x="10" y="0" width="44" height="56" fill="url(#ec-silk-rib)" />
                              <path
                                d="M12 18 Q32 26 52 14"
                                stroke="#4A3410"
                                strokeWidth="1.2"
                                fill="none"
                                opacity="0.4"
                              />
                              <path
                                d="M12 38 Q32 30 52 40"
                                stroke="#4A3410"
                                strokeWidth="1.2"
                                fill="none"
                                opacity="0.38"
                              />
                              <ellipse
                                cx="32"
                                cy="14"
                                rx="12"
                                ry="4.5"
                                fill="#FFFDF4"
                                opacity="0.52"
                              />
                            </g>
                            {/* Faceted Emerald-and-Gold Heart Brooch Setting */}
                            <path
                              d="M32 42.5 C32 42.5, 16.8 33.2, 16.8 23.2 C16.8 17.8, 20.9 14.2, 25.8 14.2 C28.7 14.2, 31 15.8, 32 18.2 C33 15.8, 35.3 14.2, 38.2 14.2 C43.1 14.2, 47.2 17.8, 47.2 23.2 C47.2 33.2, 32 42.5, 32 42.5 Z"
                              fill="none"
                              stroke="url(#ec-bezel-gold)"
                              strokeWidth="2.8"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M32 40.2 C32 40.2, 18.8 31.9, 18.8 23.3 C18.8 18.9, 22.1 16, 26.1 16 C28.6 16, 30.8 17.4, 32 19.6 C33.2 17.4, 35.4 16, 37.9 16 C41.9 16, 45.2 18.9, 45.2 23.3 C45.2 31.9, 32 40.2, 32 40.2 Z"
                              fill="url(#ec-emerald-gem)"
                              stroke="#FFF8E2"
                              strokeWidth="1.05"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M23.5 22.2 C24.6 19.9, 26.8 19.2, 28.4 20.1"
                              stroke="#FFFFFF"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.72"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reflective Lake Mist Shadow & Soft Gold-Mint Pool */}
              <div
                aria-hidden="true"
                className={`ms-pedestal-shadow ${isLidOpen ? 'ms-pedestal-shadow--lit' : ''}`}
              />
            </div>
          </div>

          {/* Editorial Invitation Copy & Remodeled Architectural Gold-Clasp Button */}
          <div className="ms-gift-footer">
            {stage !== 'opened' && stageCaption && (
              <p key={stage} className="ms-gift-caption">
                {renderIsolatedEmoji(stageCaption)}
              </p>
            )}

            <div className="ms-gift-action-wrap">
              {isClosed ? (
                <div className="ec-btn-shadow-wrap">
                  <button
                    type="button"
                    onClick={handleOpenSurprise}
                    className="ec-open-button"
                  >
                    <span className="ec-btn-border-layer" aria-hidden="true" />
                    <span className="ec-btn-heart" aria-hidden="true">
                      <svg viewBox="0 0 24 22">
                        <path d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z" />
                      </svg>
                    </span>
                    <span className="ec-btn-seal" aria-hidden="true">
                      {sealMonogram === 'PB' ? (
                        <PBHeartLogo
                          className="ms-pb-logo ms-pb-logo--button"
                          primaryColor="#F3FFF9"
                          accentColor="#F2CA74"
                          outerStrokeWidth={5}
                        />
                      ) : (
                        sealMonogram
                      )}
                    </span>
                    <span className="ec-btn-divider" aria-hidden="true" />
                    <span className="ec-open-button-text">{renderIsolatedEmoji(buttonLabel)}</span>
                    <span className="ec-btn-arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="7 6 13 12 7 18" />
                        <polyline points="13 6 19 12 13 18" />
                      </svg>
                    </span>
                    <span className="ec-btn-heart ec-btn-heart--r" aria-hidden="true">
                      <svg viewBox="0 0 24 22">
                        <path d="M12 20.2 C12 20.2, 2.2 13.7, 2.2 7.2 C2.2 3.8, 4.8 1.5, 7.9 1.5 C9.8 1.5, 11.4 2.5, 12 4.1 C12.6 2.5, 14.2 1.5, 16.1 1.5 C19.2 1.5, 21.8 3.8, 21.8 7.2 C21.8 13.7, 12 20.2, 12 20.2 Z" />
                      </svg>
                    </span>
                  </button>
                </div>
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
