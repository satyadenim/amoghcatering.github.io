import React, { useState } from 'react';
import { cn, resolvePublicAsset } from '@/utils/cn';

interface ShinyLogo3DProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

export const ShinyLogo3D: React.FC<ShinyLogo3DProps> = ({ size = 'sm', className }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const sizeClass = {
    sm: 'h-11 w-11 rounded-2xl p-0.5',
    md: 'h-14 w-14 rounded-2xl p-1',
    lg: 'h-24 w-24 rounded-[1.75rem] p-1.5',
    hero: 'h-28 w-28 sm:h-32 sm:w-32 rounded-[2rem] p-2',
  }[size];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 18, ry: px * 22 });
  };

  const reset = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-gold/65 bg-gradient-to-br from-[#EFE9F8] via-[#FFFFFF] to-[#DCECE7] shadow-[0_10px_26px_-8px_rgba(26,77,70,0.28),inset_0_1px_1px_rgba(255,255,255,0.9)] transition-transform duration-200 ease-out [transform-style:preserve-3d]',
        sizeClass,
        className
      )}
      style={{
        transform: `perspective(520px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      {/* Subtle animated pearl-lilac sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full animate-logo-shine bg-[linear-gradient(115deg,transparent_40%,rgba(235,224,250,0.65)_50%,transparent_60%)]"
      />
      <img
        src={resolvePublicAsset('./icons/amogh-mark.svg')}
        alt="Amogh Caterers Logo"
        className="relative z-10 h-full w-full rounded-[inherit] object-contain drop-shadow-[0_4px_10px_rgba(26,77,70,0.2)]"
      />
    </div>
  );
};
