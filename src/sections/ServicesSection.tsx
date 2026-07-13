"use client";
import { Image as ImageType } from "@/types/template";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

interface Service {
  name: string;
  description: string;
  price: string;
  features: string[];
  cta?: { href: string; label: string };
}

interface ServicesSectionProps {
  title: string;
  description: string;
  services: Service[];
  theme?: {
    primaryColor: string;
    secondaryColor: string;
  };
  images: ImageType[];
}

export default function ServicesSection({
  title,
  description,
  services,
  // Theme values are now used via CSS variables
  theme: _theme = {
    primaryColor: 'var(--color-primary, 212 165 116)',
    secondaryColor: 'var(--color-secondary, 232 180 184)'
  },
  images,
}: ServicesSectionProps) {
  const [viewportRef, embla] = useEmblaCarousel({
    align: "start",
    loop: false,
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollTo = useCallback(
    (index: number) => embla && embla.scrollTo(index),
    [embla]
  );

  const onSelect = useCallback(() => {
    if (!embla) return;
    setSelectedIndex(embla.selectedScrollSnap());
  }, [embla]);

  const scrollPrev = useCallback(() => {
    if (embla) embla.scrollPrev();
  }, [embla]);

  const scrollNext = useCallback(() => {
    if (embla) embla.scrollNext();
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    
    onSelect();
    setScrollSnaps(embla.scrollSnapList());
    embla.on("select", onSelect);
    
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla, onSelect]);

  const isSingleService = services.length === 1;

  return (
    <section id="services" className="pt-20 lg:pt-28 pb-8 lg:pb-12 bg-gray-50 text-foreground relative">
      <div className="w-full max-w-none mx-auto px-0 bg-transparent">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-primary">
            {title}
          </h2>
          {description ? (
            <p className="mx-auto mt-4 max-w-3xl text-base md:text-lg text-gray-700">
              {description}
            </p>
          ) : null}
        </div>

        {/* Services container */}
        <div className="relative">
          {/* Navigation Arrows - Only show if more than one service */}
          {!isSingleService && (
            <>
              <button
                onClick={scrollPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-primary hover:text-secondary transition-all duration-300"
                aria-label="Previous slide"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={scrollNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-primary hover:text-secondary transition-all duration-300"
                aria-label="Next slide"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          <div ref={viewportRef} className={`overflow-hidden ${isSingleService ? 'max-w-4xl mx-auto' : ''}`}>
            <div className={`flex ${isSingleService ? 'justify-center' : ''}`}>
              {services.map((service, index) => {
                // Map services to specific images based on name or index
                const getServiceImage = (name: string, idx: number): string => {
                  const nameLower = name.toLowerCase();
                  if (nameLower.includes('bathroom')) return '/images/gallery-2.jpg';
                  if (nameLower.includes('refinish')) return '/images/unnamed (6).jpg';
                  if (nameLower.includes('restoration')) return '/images/474519404_9255933801136529_1799345569138682778_n.jpg';
                  if (nameLower.includes('home') || nameLower.includes('remodel')) return '/images/Image20260212063740.png';
                  // Fallback to index-based images
                  const fallbackImages = [
                    '/images/gallery-2.jpg',
                    '/images/unnamed (6).jpg', 
                    '/images/474519404_9255933801136529_1799345569138682778_n.jpg',
                    '/images/Image20260212063740.png'
                  ];
                  return fallbackImages[idx % fallbackImages.length];
                };

                const getServiceHref = (name: string): string => {
                  const nameLower = name.toLowerCase().replace(/\s+/g, '-');
                  if (nameLower.includes('bathroom')) return '/service/bathroom-remodeling';
                  if (nameLower.includes('refinish')) return '/service/floor-refinishing';
                  if (nameLower.includes('restoration')) return '/service/floor-restoration';
                  if (nameLower.includes('home')) return '/service/home-remodeling';
                  return `/service/${nameLower}`;
                };
                
                const serviceImage = {
                  imageUrl: getServiceImage(service.name, index),
                  altText: `${service.name} service image`
                };
                const altText = serviceImage.altText;
                const serviceHref = getServiceHref(service.name);
                return (
                  <article
                    key={index}
                    className={`group shrink-0 overflow-hidden ${
                      isSingleService 
                        ? 'w-full max-w-md'
                        : 'w-full sm:w-1/2 lg:w-1/3'
                    }`}
                    aria-labelledby={`service-title-${index}`}
                  >
                    <div className="relative w-full aspect-[3/4]">
                      <Image
                        src={serviceImage.imageUrl}
                        alt={altText}
                        fill
                        className="object-cover"
                        sizes={isSingleService ? '(max-width: 768px) 90vw, 32rem' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
                        quality={90}
                        priority={index < 3}
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent">
                        <div className="p-4">
                          <Link 
                            href={serviceHref}
                            className="block hover:opacity-80 transition-opacity"
                          >
                            <h3 id={`service-title-${index}`} className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-[-0.01em] text-white">
                              {service.name}
                            </h3>
                          </Link>
                          {service.description ? (
                            <p className="mt-1 text-sm text-secondary/90 line-clamp-2">
                              {service.description}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
          
          {/* Dots - Only show if more than one service */}
          {!isSingleService && scrollSnaps.length > 1 && (
            <div className="flex justify-center mt-6 space-x-2">
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`w-2.5 h-2.5 rounded-full ${
                    index === selectedIndex 
                      ? 'bg-secondary w-6 scale-110' 
                      : 'bg-gray-400/50 hover:bg-secondary/70'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
