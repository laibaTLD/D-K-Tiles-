import Layout from "@/components/Layout";
import Navbar from "@/components/Navbar";
import FooterSection from "@/sections/FooterSection";
import HeroSection from "@/sections/HeroSection";
import ServiceAreasSection from "@/sections/ServiceAreasSection";
import FAQSection from "@/sections/FAQSection";
import { getLandingPageData } from "@/lib/data";
import { LandingPageData } from "@/types/template";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";

// Server-side data fetching for SSG
async function getLandingPageDataForPage(): Promise<LandingPageData> {
  const landingPageData = await getLandingPageData();

  if (!landingPageData) {
    notFound();
  }

  return landingPageData;
}

const PAGE_TITLE = "Services | D & K Tile Installation | Louisville, KY";
const PAGE_DESCRIPTION =
  "Get reliable tile installation and flooring solutions from D & K Tile Installation. Serving Louisville with ceramic tile, backsplash, marble tile & home remodeling services.";

export async function generateMetadata(): Promise<Metadata> {
  const landingPageData = await getLandingPageData();
  if (!landingPageData) {
    return { title: PAGE_TITLE, description: PAGE_DESCRIPTION };
  }
  
  const { businessName, themeData } = landingPageData;
  const title = PAGE_TITLE;
  const description = PAGE_DESCRIPTION;
  
  return {
    title,
    description,
    keywords: 'tile installation, flooring, bathroom remodeling, kitchen remodeling, Louisville, KY',
    authors: [{ name: businessName }],
    creator: businessName,
    publisher: businessName,
    robots: 'index,follow',
    
    // Open Graph
    openGraph: {
      title,
      description,
      url: 'https://www.dktileinstallation.com/service',
      siteName: businessName,
      locale: 'en_US',
      type: 'website',
    },
    
    // Twitter
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    
    // Canonical URL
    alternates: {
      canonical: 'https://www.dktileinstallation.com/service',
    },
    
    // Additional metadata
    other: {
      'theme-color': '#A34337',
    },
  };
}

export default async function ServicesPage() {
  const landingPageData = await getLandingPageDataForPage();

  const serviceAreas = [
    { city: "Louisville", region: "KY", slug: "louisville-ky" },
    { city: "Jeffersontown", region: "KY", slug: "jeffersontown-ky" },
    { city: "St. Matthews", region: "KY", slug: "st-matthews-ky" },
    { city: "Lyndon", region: "KY", slug: "lyndon-ky" },
    { city: "Prospect", region: "KY", slug: "prospect-ky" }
  ];

  const customTheme = {
    ...landingPageData.themeData,
    primaryColor: '#A34337',
    secondaryColor: '#EFDB9A'
  };

  return (
    <Layout
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      theme={customTheme}
      seoData={{ ...landingPageData.seoData, title: PAGE_TITLE, description: PAGE_DESCRIPTION }}
      landingPageData={landingPageData}
    >
      <div className="overflow-hidden" style={{ backgroundColor: '#EFDB9A', color: '#A34337' }}>
        {/* The New High-Vibe Hero Integration */}
        <HeroSection 
          title="Our Professional Services"
          subtitle="COMPLETE TILE & REMODELING SOLUTIONS"
          description="From custom bathroom renovations to expert floor refinishing, we deliver exceptional craftsmanship for all your home improvement needs in Louisville, KY."
          ctaButton={{ href: "#content", label: "Explore Services" }}
          images={landingPageData.images}
          themeData={customTheme}
        />

        <main id="content">
          {/* Main Description Section */}
          <section className="relative mx-auto max-w-7xl px-6 py-24" style={{ color: '#A34337' }}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 leading-none" style={{ color: '#A34337' }}>
                  Premium <span style={{ opacity: 0.8 }}>Flooring</span> Solutions
                </h2>
                <p className="text-xl leading-relaxed mb-8">
                  We offer comprehensive tile and flooring services including bathroom remodeling, custom tile installation, 
                  and professional floor refinishing. Transform your space with our expert craftsmanship.
                </p>
              </div>

              {/* Service Cards with Hero vibe */}
              <div className="grid gap-4">
                <div className="p-8 rounded-2xl backdrop-blur-md transition-all" style={{ 
                  backgroundColor: '#A3433710',
                  border: `1px solid #A3433720`
                }}>
                  <h3 className="text-2xl font-bold uppercase mb-4 tracking-tight" style={{ color: '#A34337' }}>Our Specialized Services</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Bathroom Remodeling
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Tile Installation
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Floor Refinishing
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Home Renovations
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Services Overview - Service Cards */}
          <section className="py-24 border-y" style={{ 
            backgroundColor: '#A3433705',
            borderColor: '#A3433710'
          }}>
            <div className="max-w-7xl mx-auto px-6">
              <h3 className="text-sm font-medium tracking-[0.3em] uppercase mb-12 text-center" style={{ color: '#A34337' }}>Our Expert Services</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Link 
                  href="/service/bathroom-remodeling"
                  className="group p-8 border transition-all duration-500 hover:bg-[#A34337] hover:text-[#EFDB9A]"
                  style={{ 
                    borderColor: '#A3433720',
                    color: '#A34337'
                  }}
                >
                  <h4 className="text-xl font-bold uppercase mb-4">Bathroom Remodeling</h4>
                  <p className="group-hover:text-[#EFDB9A]/80">Transform your bathroom into a luxury living space</p>
                </Link>
                <Link 
                  href="/service/floor-refinishing"
                  className="group p-8 border transition-all duration-500 hover:bg-[#A34337] hover:text-[#EFDB9A]"
                  style={{ 
                    borderColor: '#A3433720',
                    color: '#A34337'
                  }}
                >
                  <h4 className="text-xl font-bold uppercase mb-4">Floor Refinishing</h4>
                  <p className="group-hover:text-[#EFDB9A]/80">Professional refinishing for all types of floors</p>
                </Link>
                <Link 
                  href="/service/home-remodeling"
                  className="group p-8 border transition-all duration-500 hover:bg-[#A34337] hover:text-[#EFDB9A]"
                  style={{ 
                    borderColor: '#A3433720',
                    color: '#A34337'
                  }}
                >
                  <h4 className="text-xl font-bold uppercase mb-4">Home Remodeling</h4>
                  <p className="group-hover:text-[#EFDB9A]/80">Complete interior and exterior home upgrades</p>
                </Link>
              </div>
            </div>
          </section>

          {/* Value Propositions - Using Theme Colors */}
          <section className="max-w-7xl mx-auto px-6 py-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1px rounded-3xl overflow-hidden" style={{ 
              backgroundColor: '#A3433710',
              border: `1px solid #A3433720`
            }}>
              <div className="p-12 transition-colors hover:bg-[#A3433705]" style={{ 
                backgroundColor: '#EFDB9A',
                color: '#A34337'
              }}>
                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter" style={{ color: '#A34337' }}>Expert Craftsmanship</h4>
                <p>Skilled professionals delivering superior quality on every project.</p>
              </div>
              <div className="p-12 transition-colors hover:bg-[#A3433705]" style={{ 
                backgroundColor: '#EFDB9A',
                color: '#A34337'
              }}>
                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter" style={{ color: '#A34337' }}>Comprehensive Solutions</h4>
                <p>Complete home improvement services from start to finish.</p>
              </div>
              <div className="p-12 transition-colors hover:bg-[#A3433705]" style={{ 
                backgroundColor: '#EFDB9A',
                color: '#A34337'
              }}>
                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter" style={{ color: '#A34337' }}>Quality Materials</h4>
                <p>Using only the best materials for durable and beautiful results.</p>
              </div>
            </div>
          </section>

          {/* Standard Sections with Forced Dark Theme Overrides */}
          <div className="dark-section-wrapper" style={{ backgroundColor: '#EFDB9A', color: '#A34337' }}>
            <ServiceAreasSection 
              serviceAreas={serviceAreas.map(a => ({ ...a, description: `Professional services in ${a.city}, ${a.region}.` }))}
              themeData={customTheme}
            />
            
            {landingPageData.content.faq && (
              <FAQSection 
                title="EXPERT INSIGHTS"
                description="Everything you need to know about our professional services."
                questions={landingPageData.content.faq.questions || []}
                themeData={customTheme}
              />
            )}
          </div>

          <FooterSection 
            footerTitle={landingPageData.seoData.title}
            socialsList={(landingPageData.businessData.socialLinks || []).map(s => ({ name: s.platform, url: s.url }))}
            originCity={landingPageData.businessData.address?.city || ''}
            workingScope={landingPageData.businessData.serviceAreas && landingPageData.businessData.serviceAreas.length
              ? Array.from(new Set(landingPageData.businessData.serviceAreas.map(a => a.region))).filter(r => r && r !== 'DC').join(', ')
              : ''}
            contactEmail={landingPageData.businessData.email}
            agencyName={landingPageData.businessName}
            currentYear={new Date().getFullYear()}
            themeData={customTheme}
            businessName={landingPageData.businessName}
            businessData={landingPageData.businessData}
          />
        </main>
      </div>
    </Layout>
  );
}