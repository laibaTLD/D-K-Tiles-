"use client";
import Image from 'next/image';
import { CTAContent, Image as ImageType } from '@/types/template';

interface CTASectionProps {
  data: CTAContent;
  theme?: {
    primaryColor?: string;
    secondaryColor?: string;
    backgroundColor?: string;
    textColor?: string;
    mutedTextColor?: string;
    buttonTextColor?: string;
    cardBackgroundColor?: string;
    borderColor?: string;
  };
  images?: ImageType[];
}

const CTASection: React.FC<CTASectionProps> = ({ data, theme, images }) => {
  // Use "Quiet Luxury" palette as defaults
  const primary = theme?.primaryColor || '#A34337';
  const secondary = theme?.secondaryColor || '#EFDB9A';
  
  // Outer section background (the darker shade)
  const sectionBg = primary;
  
  // Inner card background (the lighter shade)
  const cardBg = secondary;
  
  // Content colors
  const titleColor = primary;
  const subHeadingColor = `${primary}CC`;
  const buttonBg = primary;
  const buttonText = secondary;

  // Background image from data images, with safe fallback
  const ctaImage = images?.find((img) => img.slotName === 'cta-image-1')?.imageUrl ||
    '/images/unnamed (21).jpg';

  return (
    <section className="py-12 md:py-16" style={{ backgroundColor: sectionBg }}>
      <div className="max-w-[92vw] md:max-w-[88vw] mx-auto">
        <div 
          className="rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-transform duration-500 hover:scale-[1.01]" 
          style={{ backgroundColor: cardBg }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-0 items-stretch">
            {/* Left Content Column */}
            <div className="col-span-12 md:col-span-7 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              {data.subHeading && (
                <div 
                  className="text-xs md:text-sm uppercase tracking-[0.3em] font-normal mb-6" 
                  style={{ color: primary }}
                >
                  {data.subHeading}
                </div>
              )}
              
              <h2 
                className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase leading-[1.2] tracking-tight mb-8"
                style={{ 
                  color: primary,
                }}
              >
                {data.heading || "Ready to transform your space?"}
              </h2>

              <div className="flex flex-wrap gap-4 mt-2">
                {data.ctaButton && (
                  <a
                    href={data.ctaButton.href || "/contact-us"}
                    className="inline-flex items-center justify-center rounded-xl px-8 py-4 text-sm font-normal uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-lg"
                    style={{ 
                      backgroundColor: primary, 
                      color: secondary,
                      boxShadow: `0 10px 20px ${primary}40`
                    }}
                  >
                    {data.ctaButton.label || 'Get a Free Quote'}
                  </a>
                )}
              </div>
            </div>

            {/* Right Image Column */}
            <div className="col-span-12 md:col-span-5 relative min-h-[300px] md:min-h-full overflow-hidden">
              <div className="absolute inset-0 p-4 md:p-6 lg:p-8">
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={ctaImage}
                    alt="CTA visual"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 40vw, 30vw"
                    className="object-cover transition-transform duration-700 hover:scale-110"
                    priority
                  />
                  {/* Subtle overlay to tie image to theme */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent mix-blend-multiply" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;