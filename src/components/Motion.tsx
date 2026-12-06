import React from 'react';
import { withBase } from '../utils/url';

export const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ImageCurtainProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
}

export const ImageCurtain: React.FC<ImageCurtainProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[16/10]',
}) => (
  <div className={`group relative overflow-hidden rounded-sm bg-[#042141]/8 ${aspectClass} ${className}`}>
    <img
      src={withBase(src)}
      alt={alt}
      loading="lazy"
      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] ${imgClassName}`}
    />
  </div>
);

interface ParallaxHeroProps {
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  overlayClassName?: string;
  children: React.ReactNode;
}

/**
 * Full-bleed 100vh editorial hero: direct background <img> + .wrap > .hero-text
 * with CSS ::after readability scrim and mobile top clearance below the fixed header.
 */
export const ParallaxHero: React.FC<ParallaxHeroProps> = ({
  imageSrc,
  imageAlt,
  imagePosition = 'object-center',
  children,
}) => (
  <section
    data-enter
    className="hero relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#021329] pt-[76px] lg:h-[100vh]"
  >
    <img
      src={withBase(imageSrc)}
      alt={imageAlt}
      className={`pointer-events-none absolute inset-x-0 top-[76px] bottom-0 z-0 h-[calc(100%-76px)] w-full object-cover lg:inset-0 lg:h-full ${imagePosition}`}
    />
    <div className="wrap relative z-10 py-10 sm:py-14 lg:py-16">
      <div className="hero-text max-w-[680px]">{children}</div>
    </div>
  </section>
);

interface SectionLabelProps {
  index: string;
  label: string;
  accent?: 'gold' | 'green' | 'white';
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  index,
  label,
  accent = 'gold',
}) => {
  const colorClass =
    accent === 'green'
      ? 'text-[#245B32]'
      : accent === 'white'
        ? 'text-[#DAA752]'
        : 'text-[#7D5615]';

  return (
    <p className={`font-mono text-[12px] font-semibold uppercase tracking-[0.14em] ${colorClass}`}>
      {index} · {label}
    </p>
  );
};
