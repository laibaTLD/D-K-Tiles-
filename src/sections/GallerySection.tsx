"use client";

import { Image } from "@/types/template";
import { useMemo } from "react";
import NextImage from "next/image";

// Import the Carousel component
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

interface GallerySectionProps {
  title: string;
  description: string;
  images?: Image[];
}

// **Inline CSS for react-responsive-carousel with theme colors**
const RRC_CUSTOM_STYLES = `
  /* Customizing the appearance with theme colors */
  .carousel .control-arrow, .carousel.carousel-slider .control-arrow {
    opacity: 0.8;
    background: rgba(79, 70, 229, 0.9);
  }
  
  .carousel .control-arrow:hover, .carousel.carousel-slider .control-arrow:hover {
    opacity: 1;
    background: rgba(79, 70, 229, 1);
  }
  .carousel .control-dots .dot {
    background: #9ca3af;
    box-shadow: none;
    opacity: 0.5;
  }
  .carousel .control-dots .dot.selected {
    background: #4F46E5;
    opacity: 1;
    transform: scale(1.2);
  }
`;

export default function GallerySection({
  title: _title,
  description: _description,
  images,
}: GallerySectionProps) {
  // Filter provided images or provide fallbacks
  const galleryImages: Image[] = useMemo(() => {
    return [
      {
        id: "1",
        slotName: "gallery",
        title: "Professional Tile Installation",
        altText: "Professional tile installation",
        imageUrl:"/images/gallery-1.jpg",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        slotName: "gallery",
        title: "Bathroom Renovation",
        altText: "Bathroom tile and flooring renovation",
        imageUrl:"/images/gallery-2.jpg",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
      {
        id: "3",
        slotName: "gallery",
        title: "Flooring Services",
        altText: "Professional flooring installation services",
        imageUrl:"/images/gallery-3.jpg",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
      {
        id: "4",
        slotName: "gallery",
        title: "Kitchen Tile Work",
        altText: "Kitchen tile installation and backsplash",
        imageUrl:"/images/unnamed (1).jpg",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
      {
        id: "5",
        slotName: "gallery",
        title: "Modern Flooring Design",
        altText: "Contemporary flooring installation with modern patterns",
        imageUrl:"/images/unnamed (5).jpg",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
      {
        id: "6",
        slotName: "gallery",
        title: "Luxury Tile Design",
        altText: "High-end luxury tile design and installation",
        imageUrl:"/images/unnamed (16).jpg",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
      {
        id: "7",
        slotName: "gallery",
        title: "Commercial Flooring",
        altText: "Professional commercial flooring solutions",
        imageUrl:"/images/unnamed (21).jpg",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
      {
        id: "8",
        slotName: "gallery",
        title: "Elegant Bathroom Design",
        altText: "Elegant bathroom tile design and installation",
        imageUrl:"/images/o.jpg",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
      {
        id: "9",
        slotName: "gallery",
        title: "Complete Flooring Transformation",
        altText: "Complete flooring transformation and renovation",
        imageUrl:"/images/Image20260212063723.png",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
      {
        id: "10",
        slotName: "gallery",
        title: "Premium Installation Service",
        altText: "Premium tile installation service with quality craftsmanship",
        imageUrl:"/images/Image20260212063831.png",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
      {
        id: "11",
        slotName: "gallery",
        title: "Expert Tile Craftsmanship",
        altText: "Expert tile craftsmanship with precision installation",
        imageUrl:"/images/unnamed (10).jpg",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
      {
        id: "12",
        slotName: "gallery",
        title: "Custom Tile Solutions",
        altText: "Custom tile solutions tailored to your space",
        imageUrl:"/images/unnamed (13).jpg",
        category: "gallery",
        landingPageId: "default",
        createdAt: new Date().toISOString(),
      },
    ];
  }, []);

  return (
    <section id="gallery" className="py-20 bg-gray-900 text-[#f1e6e6]">
      <style dangerouslySetInnerHTML={{ __html: RRC_CUSTOM_STYLES }} />
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Gallery
          </h2>
          <p className="text-xl text-primary max-w-3xl mx-auto">
            Explore our finest tile and flooring installations. Each project showcases our commitment to quality craftsmanship and attention to detail.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {galleryImages.map((image) => (
            <div 
              key={image.id} 
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              {/* Image Container */}
              <div className="relative aspect-video">
                <NextImage
                  src={image.imageUrl}
                  alt={image.altText || image.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-semibold text-lg mb-1">
                      {image.title}
                    </h3>
                    <p className="text-gray-200 text-sm">
                      {image.altText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="bg-primary hover:bg-primary/80 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300 transform hover:scale-105">
            View More Projects
          </button>
        </div>
      </div>
    </section>
  );
}