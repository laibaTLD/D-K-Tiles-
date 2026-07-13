import Layout from "@/components/Layout";
import FooterSection from "@/sections/FooterSection";
import ServiceAreasSection from "@/sections/ServiceAreasSection";
import FAQSection from "@/sections/FAQSection";
import HeroSection from "@/sections/HeroSection";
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
  "Licensed Bathroom Remodeling Service Contractor Louisville, KY | D & K Tile Installation";
const PAGE_DESCRIPTION =
  "D & K Tile Installation provides expert tile bathroom remodeling services in Louisville, KY, helping homeowners revive dull, scratched, and worn floors. Expert tile work, flooring & full bathroom upgrades.";

export async function generateMetadata(): Promise<Metadata> {
  const landingPageData = await getLandingPageData();
  if (!landingPageData) {
    return { title: PAGE_TITLE, description: PAGE_DESCRIPTION };
  }

  const { businessName, themeData } = landingPageData;

  return {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    keywords:
      "bathroom remodeling, tile bathroom, shower remodel, Louisville, KY",
    authors: [{ name: businessName }],
    creator: businessName,
    publisher: businessName,
    robots: "index,follow",
    openGraph: {
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: "https://www.dktileinstallation.com/service/bathroom-remodeling",
      siteName: businessName,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
    },
    alternates: {
      canonical: "https://www.dktileinstallation.com/service/bathroom-remodeling",
    },
    other: {
      "theme-color": themeData?.primaryColor ?? "#A34337",
    },
  };
}

export default async function BathroomRemodelingPage() {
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
          title="Professional Bathroom Remodeling"
          subtitle="PREMIUM RENOVATIONS ACROSS LOUISVILLE, KY"
          description="Transform your outdated bathroom into a luxurious, functional space with D&K Tile Installation's expert craftsmanship and professional renovation services."
          ctaButton={{ href: "#content", label: "View Our Process" }}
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
                  Crafting <span style={{ opacity: 0.8 }}>Exceptional</span> Bathroom Spaces
                </h2>
                <p className="text-xl leading-relaxed mb-8">
                  Our comprehensive bathroom remodeling services handle everything from simple updates to complete luxury renovations.
                  We bring precision and quality to every tile and fixture in your home or office.
                </p>
              </div>

              {/* Service Cards with Hero vibe */}
              <div className="grid gap-4">
                <div className="p-8 rounded-2xl backdrop-blur-md transition-all" style={{
                  backgroundColor: '#A3433710',
                  border: `1px solid #A3433720`
                }}>
                  <h3 className="text-2xl font-bold uppercase mb-4 tracking-tight" style={{ color: '#A34337' }}>Our Core Solutions</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Bathroom Remodeling
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Tile Installation
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Shower Renovation
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Vanity & Fixture Updates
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
                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter">Superior Quality</h4>
                <p>Artisan-level tile installation and finishing, using premium materials for lasting beauty.</p>
              </div>
              <div className="p-12 transition-colors hover:bg-[#A3433705]" style={{
                backgroundColor: '#EFDB9A',
                color: '#A34337'
              }}>
                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter">Waterproof Expertise</h4>
                <p>Professional-grade waterproofing techniques to ensure your bathroom stays leak-free.</p>
              </div>
              <div className="p-12 transition-colors hover:bg-[#A3433705]" style={{
                backgroundColor: '#EFDB9A',
                color: '#A34337'
              }}>
                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter">Turnkey Process</h4>
                <p>From design consultation to final installation, we handle your entire bathroom transformation.</p>
              </div>
            </div>
          </section>

          {/* Standard Sections with Forced Dark Theme Overrides */}
          <div className="dark-section-wrapper" style={{ backgroundColor: '#EFDB9A', color: '#A34337' }}>
          
         

            {landingPageData.content.faq && (
              <FAQSection
                title="EXPERT INSIGHTS"
                description="Everything you need to know about your renovation."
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
