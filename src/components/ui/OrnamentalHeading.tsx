import React from 'react';
import { cn } from '@/utils/cn';

interface OrnamentalHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export const OrnamentalHeading: React.FC<OrnamentalHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className,
  as: Tag = 'h2',
}) => {
  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'mb-3 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]',
            light
              ? 'border-gold/40 bg-white/10 text-gold-light dark:border-maroon/25 dark:bg-maroon/10 dark:text-maroon'
              : 'border-gold-muted/30 bg-ivory-warm/80 text-gold-dim dark:border-gold/30 dark:bg-maroon/35 dark:text-gold-light'
          )}
        >
          <span
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              light ? 'bg-gold-light dark:bg-maroon' : 'bg-maroon dark:bg-gold'
            )}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <Tag
        className={cn(
          Tag === 'h1'
            ? 'text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-6xl'
            : Tag === 'h2'
              ? 'text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-[2.75rem]'
              : 'text-2xl font-semibold leading-[1.2]',
          light ? 'text-ivory dark:text-ink' : 'text-ivory'
        )}
      >
        {title}
      </Tag>
      <div
        className={cn(
          'mt-4 flex items-center gap-2',
          align === 'center' ? 'justify-center' : 'justify-start'
        )}
        aria-hidden="true"
      >
        <span className={cn('h-px w-10', light ? 'bg-gold/45 dark:bg-maroon/35' : 'bg-maroon/30 dark:bg-gold/45')} />
        {/* Botanical three-petal lotus divider */}
        <svg viewBox="0 0 28 14" className={cn('h-3.5 w-7', light ? 'text-gold-light dark:text-maroon' : 'text-maroon dark:text-gold')}>
          <path
            d="M14 1 C16.5 4.8 16.5 8.8 14 12 C11.5 8.8 11.5 4.8 14 1Z"
            fill="currentColor"
          />
          <path
            d="M4 10 C7.5 6.8 10.5 7.4 12.2 11.6 C8.5 12.4 5.8 11.8 4 10Z"
            fill="currentColor"
            opacity="0.58"
          />
          <path
            d="M24 10 C20.5 6.8 17.5 7.4 15.8 11.6 C19.5 12.4 22.2 11.8 24 10Z"
            fill="currentColor"
            opacity="0.58"
          />
        </svg>
        <span className={cn('h-px w-10', light ? 'bg-gold/45 dark:bg-maroon/35' : 'bg-maroon/30 dark:bg-gold/45')} />
      </div>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-sm leading-relaxed sm:text-base',
            light ? 'text-ivory/85 dark:text-ink-muted' : 'text-ivory-muted/85'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
