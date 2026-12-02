import React, { useState } from 'react';
import { motion } from 'motion/react';

/**
 * Project Dignité's signature Endless-Knot emblem representing continuity,
 * human worth, and the unbroken connection between generations.
 */
export const EndlessKnotIcon: React.FC<{
  className?: string;
  color?: string;
  strokeWidth?: number;
}> = ({ className = 'w-9 h-9', color = 'currentColor', strokeWidth = 2.4 }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer interwoven continuous loops */}
    <path
      d="M32 10C39 10 44 15 44 22C44 31 20 33 20 42C20 49 25 54 32 54C39 54 44 49 44 42C44 33 20 31 20 22C20 15 25 10 32 10Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 32C10 25 15 20 22 20C31 20 33 44 42 44C49 44 54 39 54 32C54 25 49 20 42 20C33 20 31 44 22 44C15 44 10 39 10 32Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Subtle four-corner dignity stars */}
    <circle cx="32" cy="32" r="2.2" fill={color} />
  </svg>
);

/**
 * Calligraphic cursive SVG wordmark for "Dignité" preserving crisp vector curves.
 */
export const DigniteCursiveWordmark: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = 'h-7 w-auto', color = '#1746B8' }) => (
  <svg
    viewBox="0 0 176 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Dignité"
  >
    <text
      x="4"
      y="38"
      fill={color}
      style={{
        fontFamily: "'Playfair Display', Georgia, serif",
        fontStyle: 'italic',
        fontWeight: 600,
        fontSize: '36px',
        letterSpacing: '-0.02em',
      }}
    >
      Dignité
    </text>
    <path
      d="M8 44C44 48 92 43 136 45"
      stroke={color}
      strokeOpacity="0.45"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const DigniteLogoLockup: React.FC<{
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}> = ({ variant = 'dark', size = 'md' }) => {
  const iconColor = variant === 'light' ? '#FFFFFF' : '#1746B8';
  const textColor = variant === 'light' ? '#FFFFFF' : '#172B55';
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-14 h-14',
  };
  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl',
  };

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-xl ${
          variant === 'light'
            ? 'bg-white/15 p-1.5 border border-white/25'
            : 'bg-[#E4F0FC] p-1.5 border border-[#C9DDF5]'
        }`}
      >
        <EndlessKnotIcon className={iconSizes[size]} color={iconColor} strokeWidth={2.5} />
      </span>
      <span
        className={`font-editorial italic font-semibold tracking-tight ${textSizes[size]}`}
        style={{ color: textColor }}
      >
        Dignité
      </span>
    </span>
  );
};

export const DelicateSparkleStar: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4 text-[#1746B8]',
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
  </svg>
);

export const LoadingScreen: React.FC<{ visible: boolean }> = ({ visible }) => {
  if (!visible) return null;
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: visible ? 1 : 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F7FAFE] bg-gingham-subtle px-6"
      aria-label="Loading Project Dignité"
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col items-center text-center"
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          className="mb-5 rounded-3xl bg-white p-5 shadow-sm border border-[#C9DDF5]"
        >
          <EndlessKnotIcon className="w-16 h-16" color="#1746B8" strokeWidth={2.3} />
        </motion.div>
        <p className="font-editorial italic text-3xl text-[#172B55] tracking-tight">
          Project Dignité
        </p>
        <p className="mt-1.5 text-sm text-[#1746B8] font-medium">
          Dignity for Every Generation.
        </p>
      </motion.div>
    </motion.div>
  );
};

export const SafeImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}> = ({ src, alt, className = '', fallbackTitle }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gingham-soft border border-[#C9DDF5] text-[#1746B8] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <EndlessKnotIcon className="w-10 h-10 mb-2 opacity-75" color="#1746B8" />
        {fallbackTitle && (
          <span className="text-xs font-medium text-[#172B55]/80 max-w-[18ch]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};
