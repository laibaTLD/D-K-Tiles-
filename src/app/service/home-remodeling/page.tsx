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
    "Experienced & Skilled Home Remodeler in Louisville, KY | D & K Tile Installation";
const PAGE_DESCRIPTION =
    "Transform your home with expert remodeling services by D & K Tile in Louisville, KY. We specialize in tile work, flooring, bathrooms & full home upgrades.";

export async function generateMetadata(): Promise<Metadata> {
    const landingPageData = await getLandingPageData();
    if (!landingPageData) {
        return { title: PAGE_TITLE, description: PAGE_DESCRIPTION };
    }

    const { businessName, themeData } = landingPageData;

    return {
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        keywords: "home remodeling, tile work, flooring, Louisville, KY",
        authors: [{ name: businessName }],
        creator: businessName,
        publisher: businessName,
        robots: "index,follow",
        openGraph: {
            title: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            url: "https://www.dktileinstallation.com/service/home-remodeling",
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
            canonical: "https://www.dktileinstallation.com/service/home-remodeling",
        },
        other: {
            "theme-color": themeData?.primaryColor ?? "#A34337",
        },
    };
}

export default async function HomeRemodelingPage() {
    const landingPageData = await getLandingPageDataForPage();


    return (
        <Layout
            title={PAGE_TITLE}
            description={PAGE_DESCRIPTION}
            theme={{
                ...landingPageData.themeData,
                primaryColor: '#A34337',
                secondaryColor: '#EFDB9A'
            }}
            seoData={{ ...landingPageData.seoData, title: PAGE_TITLE, description: PAGE_DESCRIPTION }}
            landingPageData={landingPageData}
        >
        <div className="overflow-hidden" style={{ backgroundColor: '#EFDB9A', color: '#A34337' }}>
                <HeroSection
                    title="Professional Home Remodeling"
                    subtitle="EXPERT RENOVATIONS ACROSS MD & DC"
                    description="Transform your space with our expert remodeling services. From interiors to exteriors, we deliver flawless results that last."
                    ctaButton={{ href: "#content", label: "View Our Work" }}
                    images={landingPageData.images}
                    themeData={{
                        ...landingPageData.themeData,
                        primaryColor: '#A34337',
                        secondaryColor: '#EFDB9A'
                    }}
                />

                <main id="content">
                    <section className="relative mx-auto max-w-7xl px-6 py-24" style={{ color: '#A34337' }}>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 leading-none" style={{ color: '#A34337' }}>
                                    Creating <span style={{ opacity: 0.8 }}>Stunning</span> Spaces
                                </h2>
                                <p className="text-xl leading-relaxed mb-8">
                                    Our professional remodeling services deliver exceptional results for residential and commercial properties.
                                    From meticulous prep work to flawless finishes, we transform spaces with precision and artistry.
                                </p>
                            </div>

                            <div className="grid gap-4">
                                <div className="p-8 rounded-2xl backdrop-blur-md transition-all" style={{
                                    backgroundColor: `${landingPageData.themeData?.primaryColor || '#000000'}10`,
                                    border: `1px solid ${landingPageData.themeData?.primaryColor || '#000000'}20`
                                }}>
                                    <h3 className="text-2xl font-bold uppercase mb-4 tracking-tight" style={{ color: '#A34337' }}>Our Remodeling Services</h3>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Kitchen Remodeling
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Basement Finishing
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Home Additions
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A34337' }} /> Interior Renovations
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </section>

               

                    <section className="max-w-7xl mx-auto px-6 py-24">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-1px rounded-3xl overflow-hidden" style={{
                            backgroundColor: '#A3433710',
                            border: `1px solid #A3433720`
                        }}>
                            <div className="p-12 transition-colors hover:bg-[#A3433705]" style={{
                                backgroundColor: '#EFDB9A',
                                color: '#A34337'
                            }}>
                                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter">Premium Materials</h4>
                                <p>We use only the highest quality materials for lasting, beautiful results.</p>
                            </div>
                            <div className="p-12 transition-colors hover:bg-[#A3433705]" style={{
                                backgroundColor: '#EFDB9A',
                                color: '#A34337'
                            }}>
                                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter">Meticulous Planning</h4>
                                <p>Thorough planning ensures perfect results that stand the test of time.</p>
                            </div>
                            <div className="p-12 transition-colors hover:bg-[#A3433705]" style={{
                                backgroundColor: '#EFDB9A',
                                color: '#A34337'
                            }}>
                                <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter">Expert Craftsmanship</h4>
                                <p>Skilled professionals dedicated to your vision and quality.</p>
                            </div>
                        </div>
                    </section>

                    <div className="dark-section-wrapper" style={{ backgroundColor: '#EFDB9A', color: '#A34337' }}>
                       

                        {landingPageData.content.faq && (
                            <FAQSection
                                title="EXPERT INSIGHTS"
                                description="Everything you need to know about our professional remodeling services."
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
                            ? Array.from(new Set(landingPageData.businessData.serviceAreas.map(a => a.region))).filter(r => r && r !== 'DC').join(', ')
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
