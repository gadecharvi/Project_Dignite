import React, { useEffect, useRef, useState } from 'react';
import type { SiteStat } from '../types';

export const AnimatedStatCard: React.FC<{ stat: SiteStat }> = ({ stat }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (stat.isPlaceholder || stat.value === null || hasAnimated) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setHasAnimated(true);
        const target = stat.value ?? 0;
        const duration = 900;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(target * eased));
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [stat.isPlaceholder, stat.value, hasAnimated]);

  const showPlaceholder = stat.isPlaceholder || stat.value === null;

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-[#C9DDF5] bg-white p-6 text-center transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1746B8] tabular-nums">
        {showPlaceholder ? '—' : `${displayValue.toLocaleString()}${stat.suffix}`}
      </div>
      <div className="mt-2 text-sm font-medium text-[#172B55]">{stat.label}</div>
      <div className="mt-1 text-xs text-[#172B55]/60">
        {showPlaceholder ? 'Verified figure pending' : 'Verified community record'}
      </div>
    </div>
  );
};
