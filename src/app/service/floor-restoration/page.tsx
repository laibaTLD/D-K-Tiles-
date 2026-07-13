import Layout from "@/components/Layout";
import FooterSection from "@/sections/FooterSection";
import ServiceAreasSection from "@/sections/ServiceAreasSection";
import FAQSection from "@/sections/FAQSection";
import HeroSection from "@/sections/HeroSection"; // Assuming you have this now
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

const PAGE_TITLE =
  "Hire Now Our Professional Floor Restoration Contractor Louisville, KY | D & K Tile Installation";
const PAGE_DESCRIPTION =
  "Looking for reliable floor restoration contractors in Louisville, KY? D & K Tile offers expert floor repair, refinishing, and restoration solutions. Contact us for a free estimate.";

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
    keywords: 'floor restoration, floor repair, water damage restoration, subfloor repair, Louisville, KY',
    authors: [{ name: businessName }],
    creator: businessName,
    publisher: businessName,
    robots: 'index,follow',
    
    openGraph: {
      title,
      description,
      url: 'https://www.dktileinstallation.com/service/floor-restoration',
      siteName: businessName,
      locale: 'en_US',
      type: 'website',
    },
    
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    
    alternates: {
      canonical: 'https://www.dktileinstallation.com/service/floor-restoration',
    },
    
    other: {
      'theme-color': themeData?.primaryColor,
    },
  };
}

export default async function FloorRestorationPage() {
  const landingPageData = await getLandingPageDataForPage();

  

  return (
    <Layout
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      theme={landingPageData.themeData}
      seoData={{ ...landingPageData.seoData, title: PAGE_TITLE, description: PAGE_DESCRIPTION }}
      landingPageData={landingPageData}
    >
      <div className="overflow-hidden" style={{ backgroundColor: '#EFDB9A', color: '#A34337' }}>
        {/* The New High-Vibe Hero Integration */}
        <HeroSection 
          title="Professional Floor Restoration"
          subtitle="EXPERT FLOOR REPAIR ACROSS LOUISVILLE, KY"
          description="Restore damaged floors with D&K Tile Installation's professional services. From water damage to structural repairs, we deliver lasting results."
          ctaButton={{ href: "#content", label: "View Our Work" }}
          images={landingPageData.images}
          themeData={{
            ...landingPageData.themeData,
            primaryColor: '#A34337',
            secondaryColor: '#EFDB9A'
          }}
        />

        <main id="content">
          {/* Main Description Section */}
          <section className="relative mx-auto max-w-7xl px-6 py-24" style={{ color: '#A34337' }}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 leading-none" style={{ color: '#A34337' }}>
                  Restoring <span style={{ opacity: 0.8 }}>Damaged</span> Floors
                </h2>
                <p className="text-xl leading-relaxed mb-8">
                  Our professional floor restoration services repair water damage, structural issues, and wear. 
                  From subfloor replacement to complete rebuilding, we ensure safe, durable results.
                </p>
              </div>

              {/* Service Cards with Hero vibe */}
              <div className="grid gap-4">
                <div className="p-8 rounded-2xl backdrop-blur-md transition-all" style={{ 
                  backgroundColor: '#A3433710',
                  border: `1px solid #A3433720`
                }}>
                  <h3 className="text-2xl font-bold uppercase mb-4 tracking-tight" style={{ color: '#A34337' }}>Our Restoration Services</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Water Damage Repair
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Subfloor Replacement
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Structural Repair
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Floor Rebuilding
                    </li>
                  </ul>
                </div>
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
                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter">Expert Assessment</h4>
                <p>Thorough damage evaluation and professional restoration planning for optimal results.</p>
              </div>
              <div className="p-12 transition-colors hover:bg-[#A3433705]" style={{ 
                backgroundColor: '#EFDB9A',
                color: '#A34337'
              }}>
                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter">Structural Integrity</h4>
                <p>We repair and reinforce subfloors and structural elements for lasting safety.</p>
              </div>
              <div className="p-12 transition-colors hover:bg-[#A3433705]" style={{ 
                backgroundColor: '#EFDB9A',
                color: '#A34337'
              }}>
                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter">Emergency Response</h4>
                <p>24/7 availability for urgent water damage and floor repair emergencies.</p>
              </div>
            </div>
          </section>

          {/* Standard Sections with Forced Dark Theme Overrides */}
          <div className="dark-section-wrapper" style={{ backgroundColor: '#EFDB9A', color: '#A34337' }}>
           
            
            {landingPageData.content.faq && (
              <FAQSection 
                title="EXPERT INSIGHTS"
                description="Everything you need to know about floor restoration and repair."
                questions={landingPageData.content.faq.questions || []}
                themeData={{
                  ...landingPageData.themeData,
                  primaryColor: '#A34337',
                  secondaryColor: '#EFDB9A'
                }}
              />
            )}
          </div>

          <FooterSection 
            footerTitle={landingPageData.seoData.title}
            socialsList={(landingPageData.businessData.socialLinks || []).map(s => ({ name: s.platform, url: s.url }))}
            originCity={landingPageData.businessData.address?.city || ''}
            workingScope={landingPageData.businessData.serviceAreas && landingPageData.businessData.serviceAreas.length
              ? Array.from(new Set(landingPageData.businessData.serviceAreas.map(a => a.region)))
                  .filter(r => r && r !== 'DC')
                  .join(', ')
              : ''}
            contactEmail={landingPageData.businessData.email}
            agencyName={landingPageData.businessName}
            currentYear={new Date().getFullYear()}
            themeData={{
              ...landingPageData.themeData,
              primaryColor: '#A34337',
              secondaryColor: '#EFDB9A'
            }}
          />
        </main>
      </div>
    </Layout>

  );
}