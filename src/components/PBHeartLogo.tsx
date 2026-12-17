import { useId } from 'react';

interface PBHeartLogoProps {
  className?: string;
  primaryColor?: string;
  accentColor?: string;
  outerStrokeWidth?: number;
  ariaLabel?: string;
}

const P_OUTER_PATH =
  'M 56 61 L 84 61 C 98 61, 103.5 68.5, 103.5 79.5 C 103.5 90.5, 95.5 97.5, 81 97.5 L 79 97.5 L 79 121.5 C 79 123.2, 81 123.8, 85.5 123.8 L 88.5 123.8 L 88.5 126 L 56 126 L 56 123.8 L 61.5 123.8 C 66 123.8, 68 123.2, 68 121.5 L 68 65.5 C 68 63.8, 66 63.2, 61.5 63.2 L 56 63.2 Z';

const P_COUNTER_PATH =
  'M 79 63.5 L 81.5 63.5 C 89.5 63.5, 93.2 69.5, 93.2 79.5 C 93.2 89, 89 94.8, 80.5 94.8 L 79 94.8 Z';

const B_OUTER_PATH =
  'M 97 61 L 122 61 C 134 61, 140.5 66.5, 140.5 75.5 C 140.5 83, 134.5 88, 126 90 C 137.5 92, 144 98, 144 108.5 C 144 120, 134.5 126, 119 126 L 94 126 L 94 123.8 L 97.5 123.8 C 100.8 123.8, 102.5 123.2, 102.5 121.5 L 102.5 65.5 C 102.5 63.8, 100.8 63.2, 97.5 63.2 L 97 63.2 Z';

const B_UPPER_COUNTER_PATH =
  'M 113.5 63.4 L 118.5 63.4 C 126 63.4, 129.5 68, 129.5 76 C 129.5 84, 125 89, 117 89 L 113.5 89 Z';

const B_LOWER_COUNTER_PATH =
  'M 113.5 91.5 L 118.5 91.5 C 128 91.5, 132.8 97.5, 132.8 108 C 132.8 118.5, 127 123.6, 117.5 123.6 L 113.5 123.6 Z';

export default function PBHeartLogo({
  className = '',
  primaryColor = '#f4f8ff',
  accentColor = '#9cc0ff',
  outerStrokeWidth = 3.3,
  ariaLabel,
}: PBHeartLogoProps) {
  const rawId = useId();
  const maskId = `pb-interlock-${rawId.replace(/:/g, '')}`;

  return (
    <svg
      viewBox="0 0 200 182"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      role={ariaLabel ? 'img' : undefined}
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="200" height="182" fill="white" />
          <path
            d={P_OUTER_PATH}
            fill="black"
            stroke="black"
            strokeWidth="4.8"
            strokeLinejoin="round"
          />
        </mask>
      </defs>

      {/* Outer Heart Contour with Top Cleft Loop */}
      <path
        d="M 100 173 C 54 142, 13 105, 13 66 C 13 29, 43 13, 68 16 C 85 18, 96 28, 102.5 38 C 106 44, 104.5 50.5, 100 50.5 C 95.5 50.5, 94 44, 97.5 38 C 104 28, 115 18, 132 16 C 157 13, 187 29, 187 66 C 187 105, 146 142, 100 173 Z"
        stroke={primaryColor}
        strokeWidth={outerStrokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Upper-Left Inner Arc */}
      <path
        d="M 24 46 C 31 28, 50 23, 68 27"
        stroke={primaryColor}
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Left Swoop Flourish Connecting Smoothly into P Bowl */}
      <path
        d="M 21 48 C 16 74, 34 97, 73 96.1"
        stroke={primaryColor}
        strokeWidth="2.7"
        strokeLinecap="round"
      />

      {/* Right Inner Crescent Flourish */}
      <path
        d="M 157 73 C 166 90, 163 107, 152 120"
        stroke={primaryColor}
        strokeWidth="2.7"
        strokeLinecap="round"
      />

      {/* Interlocking Serif Monogram: B (masked cleanly behind P's bowl) */}
      <path
        d={`${B_OUTER_PATH} ${B_UPPER_COUNTER_PATH} ${B_LOWER_COUNTER_PATH}`}
        fill={primaryColor}
        fillRule="evenodd"
        mask={`url(#${maskId})`}
      />

      {/* Interlocking Serif Monogram: P */}
      <path
        d={`${P_OUTER_PATH} ${P_COUNTER_PATH}`}
        fill={primaryColor}
        fillRule="evenodd"
      />

      {/* Upper-Right Accent Heart */}
      <path
        d="M 146 54.5 C 146 54.5, 137.5 49, 137.5 43.8 C 137.5 40.9, 139.8 39, 142.3 39 C 144.1 39, 145.4 40, 146 41.3 C 146.6 40, 147.9 39, 149.7 39 C 152.2 39, 154.5 40.9, 154.5 43.8 C 154.5 49, 146 54.5, 146 54.5 Z"
        fill={accentColor}
      />

      {/* Bottom-Center Accent Heart */}
      <path
        d="M 100 154.5 C 100 154.5, 92 149.2, 92 144.2 C 92 141.5, 94.2 139.6, 96.5 139.6 C 98.2 139.6, 99.4 140.6, 100 141.8 C 100.6 140.6, 101.8 139.6, 103.5 139.6 C 105.8 139.6, 108 141.5, 108 144.2 C 108 149.2, 100 154.5, 100 154.5 Z"
        fill={accentColor}
      />
    </svg>
  );
}
