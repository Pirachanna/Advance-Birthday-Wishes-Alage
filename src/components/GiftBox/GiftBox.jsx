import React, { useEffect, useRef, useState } from 'react';
import AtmosphereLayer from './AtmosphereLayer.jsx';
import { playBoxRevealChime, playRibbonChime } from './giftChime.js';
import './GiftBox.css';

const RISING_SPARKLES = [
  { x: '-115px', y: '-175px', size: 5, delay: '0.05s', color: '#F7E4BC' },
  { x: '108px', y: '-190px', size: 4, delay: '0.12s', color: '#F2A6C0' },
  { x: '-64px', y: '-230px', size: 6, delay: '0.18s', color: '#E5C68D' },
  { x: '58px', y: '-215px', size: 4, delay: '0.08s', color: '#FAF5F0' },
  { x: '-14px', y: '-255px', size: 5, delay: '0.22s', color: '#F2A6C0' },
  { x: '24px', y: '-185px', size: 3.5, delay: '0.15s', color: '#F7E4BC' },
  { x: '-88px', y: '-140px', size: 3.5, delay: '0.26s', color: '#F2A6C0' },
  { x: '92px', y: '-148px', size: 4.5, delay: '0.2s', color: '#E5C68D' },
  { x: '-38px', y: '-195px', size: 3, delay: '0.3s', color: '#FAF5F0' },
  { x: '42px', y: '-245px', size: 5, delay: '0.24s', color: '#F2A6C0' },
  { x: '-135px', y: '-125px', size: 3.5, delay: '0.32s', color: '#F7E4BC' },
  { x: '132px', y: '-130px', size: 3.5, delay: '0.28s', color: '#F2A6C0' },
];

function SparklesIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
      <path d="M4 17v2" />
      <path d="M5 18H3" />
    </svg>
  );
}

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
  untyingText = 'Untying the champagne ribbon...',
  openingText = 'Opening your midnight surprise...',
  buttonLabel = 'Open Your Surprise',
  hintText = 'Click the gift box or button to untie the ribbon',
  sealMonogram = 'M',
  sealLabel = 'For You',
  showAtmosphere = true,
  enableSound = true,
  fadeOutOnComplete = false,
  resetKey = 0,
  onStageChange,
  onOpenComplete,
  children,
} = {}) {
  const [stage, setStage] = useState('closed');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const timersRef = useRef([]);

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
      setTilt({ x: 0, y: 0 });
      setStage('closed');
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
      {showAtmosphere && <AtmosphereLayer illuminated={isLidOpen} />}

      {shouldShowChildren ? (
        <div className="ms-gift-stage">{children}</div>
      ) : (
        <div
          className={`ms-gift-stage ${
            stage === 'opened' && fadeOutOnComplete ? 'ms-gift-stage--fading' : ''
          }`}
        >
          {(eyebrow || title) && (
            <div className="ms-gift-header">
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
                  <div className="ms-rising-seal-badge">{sealMonogram}</div>
                  {sealLabel && <span className="ms-rising-seal-label">{sealLabel}</span>}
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
                        className={`ms-ribbon-band-v ms-satin-gold-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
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
                        className={`ms-ribbon-band-v ms-satin-gold-vertical ${
                          isUntied ? 'ms-ribbon-band-v--loose' : ''
                        }`}
                      />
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

                      {/* Sculpted 3D Champagne Gold Satin Bow */}
                      <div className={`ms-bow-stage ${isUntied ? 'ms-bow-untied' : ''}`}>
                        <div className="ms-bow-loop ms-bow-loop--left-outer" />
                        <div className="ms-bow-loop ms-bow-loop--right-outer" />
                        <div className="ms-bow-loop ms-bow-loop--left-inner" />
                        <div className="ms-bow-loop ms-bow-loop--right-inner" />
                        <div className="ms-bow-tail ms-bow-tail--left" />
                        <div className="ms-bow-tail ms-bow-tail--right" />
                        <div className="ms-bow-knot" />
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
            {stage !== 'opened' && (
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
                  <SparklesIcon className="ms-open-button-icon" />
                  <span>{buttonLabel}</span>
                </button>
              ) : stage !== 'opened' ? (
                <p className="ms-watch-label">Watch closely...</p>
              ) : null}
            </div>

            {isClosed && hintText && <p className="ms-hint-text">{hintText}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
