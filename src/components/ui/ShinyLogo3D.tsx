import React, { useState } from 'react';
import { cn, resolvePublicAsset } from '@/utils/cn';

interface ShinyLogo3DProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

/**
 * Interactive 3D glossy squircle medallion featuring the Amogh Caterers chef logo,
 * framed in #D4AF37 antique gold, #722F37 wine bevel, and #141414 obsidian depth shadow
 * over a luminous light-lilac enamel dome.
 */
export const ShinyLogo3D: React.FC<ShinyLogo3DProps> = ({ size = 'sm', className }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const sizeClass = {
    sm: 'h-12 w-12 rounded-[30%] p-[2.5px]',
    md: 'h-16 w-16 rounded-[30%] p-[3px]',
    lg: 'h-24 w-24 rounded-[29%] p-1',
    hero: 'h-28 w-28 sm:h-32 sm:w-32 rounded-[29%] p-1.5',
  }[size];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 22, ry: px * 24 });
  };

  const reset = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3DC84] via-[#D4AF37] to-[#722F37] shadow-[0_12px_26px_-8px_rgba(20,20,20,0.45),0_4px_12px_-4px_rgba(212,175,55,0.45),inset_0_1.5px_2px_rgba(255,250,224,0.85)] transition-transform duration-200 ease-out [transform-style:preserve-3d]',
        sizeClass,
        className
      )}
      style={{
        transform: `perspective(520px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      {/* Inner recessed wine + light-lilac glossy squircle bezel */}
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[26%] border border-[#722F37]/55 bg-gradient-to-b from-[#FAF6FE] via-[#EFE5FA] to-[#DCCBEF] p-[6%] shadow-[inset_0_3px_8px_rgba(114,47,55,0.22),inset_0_-2px_6px_rgba(255,255,255,0.85)]">
        {/* Top curved 3D glass specular dome reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-10%] -top-[28%] h-[68%] rounded-[50%] bg-gradient-to-b from-white/75 via-white/25 to-transparent"
        />

        {/* Animated diagonal metallic gloss sweep */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-full z-20 animate-logo-shine bg-[linear-gradient(115deg,transparent_38%,rgba(255,250,224,0.58)_50%,transparent_62%)]"
        />

        {/* Uploaded Chef Logo */}
        <img
          src={resolvePublicAsset('./images/amogh-chef-logo.png')}
          alt="Amogh Caterers Chef Logo"
          className="relative z-10 h-full w-full select-none object-contain drop-shadow-[0_3px_5px_rgba(20,20,20,0.26)]"
          draggable={false}
        />

        {/* Subtle bottom rim bounce */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[12%] bottom-[2%] z-20 h-[12%] rounded-full bg-gradient-to-t from-[#D4AF37]/25 to-transparent blur-[2px]"
        />
      </div>
    </div>
  );
};
