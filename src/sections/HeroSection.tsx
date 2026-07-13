'use client';

import Image from 'next/image';
import { useEffect, useState, useMemo, useRef } from 'react';

declare type ImageType = { 
  imageUrl: string; 
  altText?: string; 
  category?: string; 
  slotName?: string; 
};

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  ctaButton?: {
    href: string;
    label: string;
  };
  images?: ImageType[];
  themeData?: {
    primaryColor: string;
    secondaryColor: string;
  };
}

export default function HeroSection({
  title = "EXCELLENCE IN BUSINESS SOLUTIONS",
  subtitle = "YOUR TRUSTED PARTNER FOR GROWTH AND SUCCESS SINCE 2016", 
  description = "We transform visions into reality with precision, quality, and unmatched craftsmanship.",
  ctaButton = { href: "#contact", label: "Start Your Project" },
  images = [],
  themeData = {
    primaryColor: "var(--color-primary)",
    secondaryColor: "var(--color-secondary)"
  }
}: HeroSectionProps) {
  
  // Using _ prefix to indicate intentionally unused variables
  const [isLoaded, setIsLoaded] = useState(false);
  const imageInnerRefs = useRef<Array<HTMLDivElement | null>>([null, null, null, null]);

  // Filter hero images from database
  const heroImages = useMemo(() => {
    return images.filter(img => img.category === 'hero' || img.slotName === 'hero');
  }, [images]);

  // Fallback images if no database images are available - using actual images from public directory
  const fallbackImages = [
    { imageUrl: '/images/unnamed.jpg', altText: 'Professional Tile Installation' },
    { imageUrl: '/images/g3.jpg', altText: 'Quality Craftsmanship' },
    { imageUrl: '/images/g6.jpg', altText: 'Expert Flooring Solutions' },
    { imageUrl: '/images/o.jpg', altText: 'Beautiful Tile Designs' },
  ];

  // Use database images if available, otherwise use fallbacks
  const displayImages = heroImages.length > 0 
    ? heroImages.map(img => ({ 
        imageUrl: img.imageUrl, 
        altText: img.altText || 'Home improvement service' 
      }))
    : fallbackImages;

  // Pick 4 images, repeat if fewer than 4 to fill
  const gridImages = useMemo(() => {
    const imgs = displayImages.slice(0, 4);
    if (imgs.length < 4) {
      const out: typeof imgs = [];
      for (let i = 0; i < 4; i++) out.push(imgs[i % imgs.length]);
      return out;
    }
    return imgs;
  }, [displayImages]);


  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Hover spin handlers
  const handlePointerEnter = (panelIndex: number) => {
    const inner = imageInnerRefs.current[panelIndex];
    if (inner) {
      inner.classList.add('spinning');
    }
  };

  const handlePointerLeave = (panelIndex: number) => {
    const inner = imageInnerRefs.current[panelIndex];
    if (inner) {
      inner.classList.remove('spinning');
    }
  };

  // Use CSS variables for colors
  const primaryRgb = '212, 165, 116'; // RGB for primary color

  // Custom styles for image hover effects only
  const styles = `
    @keyframes spin180 { from { transform: rotateZ(-180deg); } to { transform: rotateZ(0deg); } }
    
    .hero-title {
      font-size: clamp(2rem, 5vw, 3rem);
      font-weight: bold;
      line-height: 1.2;
      letter-spacing: -0.02em;
      text-transform: uppercase;
    }

    .hero-subtitle {
      font-size: clamp(1rem, 2vw, 1.25rem);
      font-weight: normal;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    
    .hero-panel {
      transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 420ms ease;
      transform-style: preserve-3d;
      backface-visibility: hidden;
    }

    .panel-image {
      transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .panel-image img {
      transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1), filter 380ms ease;
    }

    .hero-panel:hover .panel-image img { 
      filter: brightness(0.98) contrast(1.02); 
    }

    .panel-image.spinning img { 
      animation: spin180 .6s linear; 
    }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
    <section className="relative overflow-hidden min-h-screen bg-gray-900 flex items-center justify-center">

        {/* Background Grid */}
        <div className="absolute inset-0 z-0">
          <div className="flex h-full w-full perspective-[900px] gap-0">
            {gridImages.map((imageObj, index) => (
              <div
                key={index}
                className="hero-panel relative overflow-hidden flex-[0_0_25%] h-screen bg-gray-800 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
                role="img"
                aria-label={imageObj.altText}
                onMouseEnter={() => handlePointerEnter(index)}
                onMouseLeave={() => handlePointerLeave(index)}
                onTouchStart={() => handlePointerEnter(index)}
                onTouchEnd={() => handlePointerLeave(index)}
              >
                <div 
                  className="panel-image absolute inset-0 z-[1] overflow-hidden h-full"
                  ref={(el: HTMLDivElement | null) => {
                    imageInnerRefs.current[index] = el;
                  }}
                >
                  <Image
                    src={imageObj.imageUrl}
                    alt={imageObj.altText}
                    width={500}
                    height={500}
                    className="min-w-[700px] h-full w-auto object-cover absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/25 to-gray-700/35 mix-blend-multiply z-[5] pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Vignette overlay */}
          <div className="" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-20 min-h-screen flex items-center justify-center text-center w-full pointer-events-none">
          <div className="container mx-auto px-6 max-w-4xl ">
            
          

            {/* Main Title */}
            <div className="relative isolate pt-14">
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-color-primary-light to-white" />
              <h1 
                className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase text-white relative z-10"
              >
                {title}
              </h1>
            </div>


           {/* Subtitle */}
            <div>
               <h2 className="text-base md:text-lg font-normal uppercase text-color-secondary drop-shadow-[0_0_10px_rgba(0,0,0,0.8)]">
                {subtitle}
              </h2>
            </div>

            {/* CTA Button */}
            {ctaButton && ctaButton.href && ctaButton.label && (
              <div className="pt-8 relative z-30">
                <a 
                  href={ctaButton.href} 
                  className="group hover:bg-color-primary border-2 border-color-primary hover:text-color-secondary text-color-primary pointer-events-auto inline-flex items-center gap-4 px-8 py-4 text-sm no-underline uppercase rounded-lg text-center font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl backdrop-blur-sm bg-black/20"
                >
                  <span>{ctaButton.label}</span>
                  <svg 
                    className="w-4 h-4 transition-transform group-hover:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            )}

          </div>
        </div>
      </section>
    </>
  );
}