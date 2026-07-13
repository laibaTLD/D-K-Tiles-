"use client";

import React, { useMemo } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ThemeData } from "@/types/template";

type BulletItem = string | { title: string; description?: string };

function isBulletObject(item: BulletItem): item is { title: string; description?: string } {
  return typeof item === 'object' && item !== null && 'title' in item;
}

interface ServiceAreaBulletsSectionProps {
  bullets: BulletItem[];
  theme?: ThemeData;
}

const ServiceAreaBulletsSection: React.FC<ServiceAreaBulletsSectionProps> = ({
  bullets,
  theme,
}) => {
  if (!bullets || bullets.length === 0) return null;

  const primaryColor = theme?.primaryColor || '#ffffff';
  
  // Helper function for CSS RGB values
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ?
      `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` :
      '255, 255, 255';
  };

  const primaryRgb = useMemo(() => hexToRgb(theme?.primaryColor ?? '#ffffff'), [theme?.primaryColor]);
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation({ _threshold: 0.1 });

  return (
    <section 
      ref={sectionRef} 
      className="py-12 lg:py-20 overflow-hidden relative"
    >
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px opacity-30"
          style={{ background: `linear-gradient(90deg, transparent, ${primaryColor}, transparent)` }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className={`transition-all duration-1000 ease-out ${
          sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}>
          
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bullets.map((b, idx) => {
              const titleText = isBulletObject(b) ? b.title : b;
              const descText = isBulletObject(b) ? b.description : undefined;

              return (
                <li
                  key={idx}
                  className="group relative rounded-xl p-8 transition-all duration-500 overflow-hidden"
                  style={{ 
                    transitionDelay: `${idx * 50}ms`,
                    backgroundColor: `${primaryColor}08`
                  }}
                >
                  {/* Subtle Border */}
                  <div className="absolute inset-0 border rounded-xl transition-colors duration-500" 
                       style={{ borderColor: `${primaryColor}20` }} />
                  
                  {/* Hover Accent Line */}
                  <div 
                    className="absolute top-0 left-0 h-full w-1 opacity-0 group-hover:opacity-100 transition-all duration-500"
                    style={{ backgroundColor: primaryColor }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <span 
                        className="h-1.5 w-6 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
                        style={{ backgroundColor: primaryColor }}
                      />
                      <h3 
                        className="text-sm md:text-base font-bold uppercase tracking-[0.2em] leading-tight" 
                        style={{ color: primaryColor }}
                      >
                        {titleText}
                      </h3>
                    </div>

                    {descText && (
                      <p 
                        className="text-sm leading-relaxed font-light opacity-80 group-hover:opacity-100 transition-opacity" 
                        style={{ color: primaryColor }}
                      >
                        {descText}
                      </p>
                    )}
                  </div>
                </li>

              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreaBulletsSection;