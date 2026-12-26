import React from 'react';

export interface PixelIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'currentColor',
  xmlns: 'http://www.w3.org/2000/svg',
  shapeRendering: 'crispEdges' as const,
  'aria-hidden': true,
};

/** Pixelarticons: article / newspaper */
export const PixelNewspaper: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M5 3H3v18h18V3H5zm14 2v14H5V5h14zm-2 2H7v2h10V7zM7 11h10v2H7v-2zm7 4H7v2h7v-2z" />
  </svg>
);

/** Pixelarticons: device-tv / monitor */
export const PixelMonitor: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M2 4h20v14H2V4zm2 2v10h16V6H4zm4 14h8v2H8v-2zm2-2h4v2h-4v-2z" />
  </svg>
);

/** Pixelarticons: external-link / arrow-up-right */
export const PixelArrowUpRight: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M9 5h10v10h-2V8.414l-9.293 9.293-1.414-1.414L15.586 7H9V5z" />
  </svg>
);

/** Pixelarticons: sun */
export const PixelSun: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M11 2h2v3h-2V2zm0 17h2v3h-2v-3zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM5 5h2v2H5V5zm12 0h2v2h-2V5zM5 17h2v2H5v-2zm12 0h2v2h-2v-2zM8 8h8v8H8V8zm2 2v4h4v-4h-4z" />
  </svg>
);

/** Pixelarticons: volume-2 */
export const PixelVolume2: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M11 2h2v20h-2v-2H9v-2h2V6H9V4h2V2zM7 8V6h2v2H7zm0 8H3V8h4v2H5v4h2v2zm0 0v2h2v-2H7zm10-6h-2v4h2v-4zm2-2h2v8h-2V8zm0 8v2h-4v-2h4zm0-10V6h-4v2h4z" />
  </svg>
);

/** Pixelarticons: volume-x */
export const PixelVolumeX: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M13 2h-2v2H9v2H7v2H3v8h4v2h2v2h2v2h2V2zM9 18v-2H7v-2H5v-4h2V8h2V6h2v12H9zm10-8h-2v2h-2v-2h-2v2h2v2h-2v2h2v-2h2v2h2v-2h-2v-2h2v-2z" />
  </svg>
);

/** Pixelarticons: arrow-left */
export const PixelArrowLeft: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M20 11v2H8v2H6v-2H4v-2h2V9h2v2h12zM10 7H8v2h2V7zm0 0h2V5h-2v2zm0 10H8v-2h2v2zm0 0h2v2h-2v-2z" />
  </svg>
);

/** Pixelarticons: calendar */
export const PixelCalendar: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M15 2h2v2h4v18H3V4h4V2h2v2h6V2zM5 8h14V6H5v2zm0 2v10h14V10H5zm2 2h3v3H7v-3z" />
  </svg>
);

/** Pixelarticons: clock */
export const PixelClock: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M19 3H5v2H3v14h2v2h14v-2h2V5h-2V3zm0 2v14H5V5h14zm-8 2h2v6h4v2h-6V7z" />
  </svg>
);

/** Pixelarticons: check */
export const PixelCheck: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M18 6h2v2h-2V6zm-2 4V8h2v2h-2zm-2 2v-2h2v2h-2zm-2 2h2v-2h-2v2zm-2 2h2v-2h-2v2zm-2 0v2h2v-2H8zm-2-2h2v2H6v-2zm0 0H4v-2h2v2z" />
  </svg>
);

/** Pixelarticons: reply / share */
export const PixelShare: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M14 4h2v2h2v2h2v2h-2v2h-2v2h-2v-3H9v2H7v4H5v-6h2V9h7V4zm2 4v2h-2V8h2z" />
  </svg>
);

/** Pixelarticons: label / tag */
export const PixelTag: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M2 5h12v2h2v2h2v2h2v2h-2v2h-2v2h-2v2H2V5zm2 2v10h10v-2h2v-2h2v-2h-2V9h-2V7H4zm3 3h2v2H7v-2z" />
  </svg>
);

/** Pixelarticons: heart */
export const PixelHeart: React.FC<PixelIconProps & { filled?: boolean }> = ({
  className = 'w-4 h-4',
  filled = false,
  ...rest
}) => (
  <svg {...baseProps} className={className} {...rest}>
    {filled ? (
      <path d="M9 2H5v2H3v2H1v6h2v2h2v2h2v2h2v2h2v2h2v-2h2v-2h2v-2h2v-2h2v-2h2V6h-2V4h-2V2h-4v2h-2v2h-2V4H9V2z" />
    ) : (
      <path d="M9 2H5v2H3v2H1v6h2v2h2v2h2v2h2v2h2v2h2v-2h2v-2h2v-2h2v-2h2v-2h2V6h-2V4h-2V2h-4v2h-2v2h-2V4H9V2zm0 2v2h2v2h2V6h2V4h4v2h2v6h-2v2h-2v2h-2v2h-2v2h-2v-2H9v-2H7v-2H5v-2H3V6h2V4h4z" />
    )}
  </svg>
);

/** Pixelarticons: sparkle / zap */
export const PixelSparkles: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M11 2h2v5h2v2h5v2h-5v2h-2v5h-2v-5H9v-2H4V9h5V7h2V2zm0 7H9v2h2v2h2v-2h2V9h-2V7h-2v2z" />
  </svg>
);

/** Pixelarticons: search */
export const PixelSearch: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M6 2h8v2H6V2zM4 6V4h2v2H4zm0 8H2V6h2v8zm2 2H4v-2h2v2zm8 0v2H6v-2h8zm2-2h-2v2h2v2h2v2h2v-2h-2v-2h-2v-2zm0-8h2v8h-2V6zm0 0V4h-2v2h2z" />
  </svg>
);

/** Pixelarticons: close */
export const PixelClose: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M5 5h2v2H5V5zm4 4H7V7h2v2zm2 2H9V9h2v2zm2 0h-2v2H9v2H7v2H5v2h2v-2h2v-2h2v-2h2v2h2v2h2v2h2v-2h-2v-2h-2v-2h-2v-2zm2-2v2h-2V9h2zm2-2v2h-2V7h2zm0 0V5h2v2h-2z" />
  </svg>
);

/** Pixelarticons: book-open */
export const PixelBookOpen: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M3 4h8v2h2V4h8v14h-8v2h-2v-2H3V4zm2 2v10h6V6H5zm8 0v10h6V6h-6z" />
  </svg>
);

/** Pixelarticons: copy */
export const PixelCopy: React.FC<PixelIconProps> = ({ className = 'w-4 h-4', ...rest }) => (
  <svg {...baseProps} className={className} {...rest}>
    <path d="M4 2h11v2H6v13H4V2zm4 4h12v16H8V6zm2 2v12h8V8h-8z" />
  </svg>
);
