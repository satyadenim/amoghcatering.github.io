import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play, Sparkles } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { useReducedMotion } from '@/hooks/useMotionAndWebGL';
import { useTranslation } from '@/hooks/useTranslation';
import { cn, resolvePublicAsset } from '@/utils/cn';

interface ThaliHotspot {
  id: string;
  name: string;
  portionHint: string;
  x: number; // % from left
  y: number; // % from top
  size: number; // % diameter
}

// Hotspot positions mapped directly to public/images/amogh-thali.webp
const THALI_HOTSPOTS: ThaliHotspot[] = [
  { id: 'steamed-rice', name: 'Steamed Basmati Rice', portionHint: '180–220 g / person', x: 49, y: 50, size: 30 },
  { id: 'paneer-masala', name: 'Paneer Butter Masala', portionHint: '140 g / person', x: 35, y: 20, size: 22 },
  { id: 'cucumber-raita', name: 'Cucumber Mint Raita', portionHint: '80 ml / person', x: 61, y: 18, size: 22 },
  { id: 'garlic-naan', name: 'Butter Garlic Naan', portionHint: '90 g / person', x: 80, y: 34, size: 24 },
  { id: 'chole-masala', name: 'Punjabi Chole Masala', portionHint: '130 g / person', x: 81, y: 59, size: 23 },
  { id: 'aloo-gajar-matar', name: 'Aloo Gajar Matar', portionHint: '110 g / person', x: 64, y: 79, size: 23 },
  { id: 'beans-sabzi', name: 'Spiced Green Beans', portionHint: '100 g / person', x: 36, y: 79, size: 23 },
  { id: 'matar-paneer', name: 'Matar Paneer Curry', portionHint: '130 g / person', x: 19, y: 62, size: 22 },
  { id: 'dal-tadka', name: 'Yellow Dal Tadka', portionHint: '130 g / person', x: 18, y: 37, size: 22 },
];

interface SpinningThaliShowcaseProps {
  className?: string;
}

export const SpinningThaliShowcase: React.FC<SpinningThaliShowcaseProps> = ({ className }) => {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hoveredThali, setHoveredThali] = useState(false);
  const [activeDish, setActiveDish] = useState<ThaliHotspot | null>(null);

  const thaliSrc = resolvePublicAsset(businessConfig.customThaliImage || './images/amogh-thali.webp');
  const isSpinning = !paused && !hoveredThali && !reducedMotion;

  return (
    <div
      className={cn(
        'relative mx-auto flex w-full max-w-[540px] flex-col items-center justify-center',
        className
      )}
    >
      {/* Eye-catching Gold (#D4AF37) & Wine (#722F37) Ambient Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.34)_0%,rgba(114,47,55,0.14)_48%,transparent_72%)] blur-2xl"
      />

      {/* Circular Outer Ornate Gold & Wine Frame */}
      <div
        className="relative aspect-square w-full max-w-[490px] rounded-full border border-gold/55 bg-white/55 p-3 shadow-[0_28px_64px_-24px_rgba(20,20,20,0.35),0_0_0_1px_rgba(114,47,55,0.12)_inset] backdrop-blur-sm dark:border-gold/45 dark:bg-charcoal-card/55 sm:p-4"
        onMouseEnter={() => setHoveredThali(true)}
        onMouseLeave={() => {
          setHoveredThali(false);
          setActiveDish(null);
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2.5 rounded-full border border-dashed border-maroon/40 dark:border-gold/45 animate-spin-ultra-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 rounded-full border border-gold/65"
        />

        {/* Slowly Spinning Thali Disc */}
        <div
          className={cn(
            'relative h-full w-full rounded-full transition-transform duration-500 ease-out will-change-transform',
            activeDish ? 'scale-[1.03]' : hoveredThali ? 'scale-[1.02]' : 'scale-100'
          )}
        >
          <div
            className="relative h-full w-full rounded-full animate-spin-thali"
            style={{
              animationPlayState: isSpinning ? 'running' : 'paused',
            }}
          >
            <img
              src={thaliSrc}
              alt="Traditional Indian Thali by Amogh Caterers featuring Basmati Rice, Paneer Butter Masala, Cucumber Raita, Butter Garlic Naan, Chole Masala, Dal Tadka, and Seasonal Sabzis"
              className="h-full w-full select-none rounded-full object-contain drop-shadow-[0_24px_40px_rgba(20,20,20,0.38)] transition-all duration-500"
              draggable={false}
            />

            {/* Interactive Hover-to-Zoom Dish Hotspots */}
            {!businessConfig.customThaliImage &&
              THALI_HOTSPOTS.map((dish) => {
                const isActive = activeDish?.id === dish.id;
                return (
                  <Link
                    key={dish.id}
                    to="/menu"
                    onMouseEnter={() => setActiveDish(dish)}
                    onFocus={() => {
                      setHoveredThali(true);
                      setActiveDish(dish);
                    }}
                    onBlur={() => setActiveDish(null)}
                    aria-label={`${dish.name} — ${dish.portionHint}. View in menu.`}
                    style={{
                      left: `${dish.x}%`,
                      top: `${dish.y}%`,
                      width: `${dish.size}%`,
                      height: `${dish.size}%`,
                    }}
                    className={cn(
                      'group absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 focus-visible:outline-none',
                      isActive
                        ? 'z-30 scale-[1.32] ring-2 ring-gold shadow-[0_0_24px_rgba(212,175,55,0.68)]'
                        : 'z-10 hover:z-30 hover:scale-[1.28]'
                    )}
                  >
                    {/* Magnifying circular dish crop lens visible on hover */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-0 overflow-hidden rounded-full border-2 border-gold opacity-0 transition-opacity duration-300',
                        isActive ? 'opacity-100' : 'group-hover:opacity-100'
                      )}
                      style={{
                        backgroundImage: `url("${thaliSrc}")`,
                        backgroundSize: `${Math.round(10000 / dish.size)}% ${Math.round(10000 / dish.size)}%`,
                        backgroundPosition: `${dish.x}% ${dish.y}%`,
                        backgroundRepeat: 'no-repeat',
                      }}
                    />
                  </Link>
                );
              })}
          </div>
        </div>
      </div>

      {/* Upright Floating Control & Hovered Dish Info Bar */}
      <div className="relative z-20 mt-5 flex w-full flex-wrap items-center justify-center gap-2.5">
        {activeDish ? (
          <Link
            to="/menu"
            className="royal-glass inline-flex items-center gap-2.5 rounded-full border border-gold px-4 py-2 text-xs shadow-gold transition hover:border-maroon"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-dim dark:text-gold" />
            <span className="font-semibold text-ivory">{activeDish.name}</span>
            <span className="text-saffron-warm">• {activeDish.portionHint}</span>
            <ArrowRight className="h-3.5 w-3.5 text-gold-dim dark:text-gold" />
          </Link>
        ) : (
          <div className="royal-glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] text-ivory-muted">
            <Sparkles className="h-3.5 w-3.5 text-gold-dim dark:text-gold" />
            <span>Hover any dish on the Festive Thali to zoom</span>
          </div>
        )}

        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume thali rotation' : 'Pause thali rotation'}
            className="royal-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold text-gold-light transition hover:border-maroon"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {paused ? t.hero.rotate : t.hero.pause}
          </button>
        )}
      </div>
    </div>
  );
};
