"use client";

import Link from "next/link";
import { useState, useEffect, useMemo } from "react";

interface ServiceArea {
  city: string;
  region: string;
  description?: string;
}

interface NavbarProps {
  businessName?: string;
  logoImage?: string;
  themeData?: {
    primaryColor: string;
    secondaryColor: string;
  };
  phoneNumber?: string;
  serviceAreas?: ServiceArea[];
  services?: Array<{
    name: string;
    title?: string;
  }>;
}

export default function Navbar({
  businessName,
  logoImage,
  themeData,
  phoneNumber,
  serviceAreas,
  services,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const primaryColor = themeData?.primaryColor || '#A34337';

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ?
      `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` :
      '0, 0, 0';
  };

  const primaryRgb = useMemo(() => hexToRgb(primaryColor), [primaryColor]);

  const navigationServices = [
    { label: "Bathroom Remodeling", href: "/service/bathroom-remodeling" },
    { label: "Floor Refinishing", href: "/service/floor-refinishing" },
    { label: "Floor Restoration", href: "/service/floor-restoration" },
    { label: "Home Remodeling", href: "/service/home-remodeling" },
  ];

  const logoSrc = logoImage || "/logo.png";

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
        .nav-glass {
          background: ${scrolled ? '#EFDB9A' : 'transparent'};
          backdrop-filter: ${scrolled ? 'blur(12px)' : 'none'};
          border-bottom: 1px solid ${scrolled ? '#A3433722' : 'transparent'};
        }
        .nav-link-style {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          font-weight: 600;
          transition: all 0.3s ease;
          color: ${scrolled ? '#A34337' : '#ffffff'};
        }
        .dropdown-glass {
          background: #EFDB9A;
          backdrop-filter: blur(20px);
          border: 1px solid #A3433740;
        }
        .logo-img {
          height: 40px;
          width: auto;
          object-fit: contain;
          transition: all 0.3s ease;
        }
        /* Logo filters removed per request */
      `}} />

      {/* Desktop Logo */}
      <div className="fixed top-6 left-6 z-[110] hidden lg:block">
        <Link href="/" className="transition-transform hover:scale-105">
          <img 
            src={logoSrc} 
            alt="Logo" 
            className="logo-img"
          />
        </Link>
      </div>

      {/* Desktop Nav */}
      <nav className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 h-20 nav-glass hidden lg:block`}>
        <div className="mx-auto flex h-full max-w-7xl items-center justify-end px-6">
          <div className="flex items-center gap-8">
            <Link href="/" className="nav-link-style hover:opacity-70" style={{ textShadow: scrolled ? 'none' : '0 0 8px rgba(0,0,0,0.6)' }}>Home</Link>
            <Link href="/about-us" className="nav-link-style hover:opacity-70" style={{ textShadow: scrolled ? 'none' : '0 0 8px rgba(0,0,0,0.6)' }}>About</Link>

            <div className="relative group">
              <button className="nav-link-style flex items-center gap-1" style={{ textShadow: scrolled ? 'none' : '0 0 8px rgba(0,0,0,0.6)' }}>
                Services
                <svg className="w-3 h-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="dropdown-glass rounded-xl overflow-hidden shadow-2xl min-w-[240px] py-2">
                  {navigationServices.map((s) => (
                    <Link key={s.href} href={s.href} className="block px-6 py-3 text-xs uppercase tracking-widest text-black hover:bg-[#A34337] hover:text-[#EFDB9A]">{s.label}</Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative group">
              <button className="nav-link-style flex items-center gap-1" style={{ textShadow: scrolled ? 'none' : '0 0 8px rgba(0,0,0,0.6)' }}>
                Serving Areas
                <svg className="w-3 h-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="dropdown-glass rounded-xl overflow-hidden shadow-2xl min-w-[280px] py-2">
                  {[
                    { label: "Bathroom Remodeling - Louisville", href: "/service/bathroom-remodeling/service-areas/louisville-ky" },
                    { label: "Floor Refinishing - Louisville", href: "/service/floor-refinishing/service-areas/louisville-ky" },
                    { label: "Floor Restoration - Louisville", href: "/service/floor-restoration/service-areas/louisville-ky" },
                    { label: "Home Remodeling - Louisville", href: "/service/home-remodeling/service-areas/louisville-ky" },
                  ].map((p) => (
                    <Link key={p.href} href={p.href} className="block px-6 py-3 text-xs uppercase tracking-widest text-black hover:bg-[#A34337] hover:text-[#EFDB9A]">{p.label}</Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/contact-us" className="nav-link-style hover:opacity-70" style={{ textShadow: scrolled ? 'none' : '0 0 8px rgba(0,0,0,0.6)' }}>Contact</Link>

            <Link
              href={phoneNumber ? `tel:${phoneNumber}` : "tel:2023814545"}
              className="px-6 py-2.5 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all hover:scale-105 flex items-center gap-2"
              style={{ backgroundColor: scrolled ? '#A34337' : 'rgba(0,0,0,0.3)', border: `2px solid #A34337`, color: scrolled ? '#EFDB9A' : '#ffffff' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M2.25 6.75c0-1.243 1.007-2.25 2.25-2.25h2.268a1.5 1.5 0 0 1 1.415 1.03l1.007 3.02a1.5 1.5 0 0 1-.376 1.54l-1.21 1.21a12.035 12.035 0 0 0 5.657 5.657l1.21-1.21a1.5 1.5 0 0 1 1.54-.376l3.02 1.007A1.5 1.5 0 0 1 20.25 19.5v2.25c0 1.243-1.007 2.25-2.25 2.25h-.75C8.299 24 0 15.701 0 5.25v-.75Z" /></svg>
              {phoneNumber || 'Call Now'}
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Logo */}
      <div className="lg:hidden fixed top-6 left-6 z-[110]">
        <Link href="/">
          <img 
            src={logoSrc} 
            alt="Logo" 
            className="logo-img !h-8"
          />
        </Link>
      </div>

      {/* Mobile Trigger */}
      <div className="lg:hidden fixed top-6 right-6 z-[110]">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-3 rounded-full transition-all"
          style={{ backgroundColor: isOpen ? primaryColor : 'rgba(0,0,0,0.3)', border: `2px solid ${primaryColor}`, color: '#ffffff' }}
        >
          {isOpen ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>

        {isOpen && (
          <div className="fixed inset-0 z-[-1] flex items-center justify-center animate-in fade-in zoom-in duration-300" style={{ backgroundColor: '#EFDB9A' }}>
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ background: `radial-gradient(circle at 50% 50%, rgba(${primaryRgb}, 0.3) 0%, transparent 70%)` }} />
            <div className="flex flex-col items-center space-y-8 text-2xl font-bold uppercase relative z-10" style={{ color: '#A34337' }}>
              <Link onClick={() => setIsOpen(false)} href="/">Home</Link>
              <Link onClick={() => setIsOpen(false)} href="/about-us">About</Link>
              <Link onClick={() => setIsOpen(false)} href="/service">Services</Link>
              <Link onClick={() => setIsOpen(false)} href="/service#areas">Serving Areas</Link>
              <Link onClick={() => setIsOpen(false)} href="/contact-us">Contact</Link>
              <Link
                href={phoneNumber ? `tel:${phoneNumber}` : "tel:2023814545"}
                className="mt-6 px-8 py-4 rounded-lg text-sm uppercase tracking-widest font-semibold flex items-center gap-3"
                style={{ backgroundColor: primaryColor, color: '#ffffff', boxShadow: `0 0 30px ${primaryColor}50` }}
              >
                {phoneNumber || 'Call Now'}
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
