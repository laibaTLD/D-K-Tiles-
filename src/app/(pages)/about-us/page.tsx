import { Metadata } from "next";
import { notFound } from "next/navigation";
import Layout from "@/components/Layout";
import Banner from "../../../components/Banner";
import AboutSectionLocal from "./sections/AboutSectionLocal";
import ServiceHighlightsLocal from "./sections/ServiceHighlightsLocal";
import FooterSection from "@/sections/FooterSection";
import FAQSection from "@/sections/FAQSection";

export const metadata: Metadata = {
  title: "About D & K Tile Installation | Skilled Bathroom Remodeling or Restoration Contractor",
  description: "Explore why homeowners trust D & K Tile Installation for expert tile flooring, remodeling & custom tile services in Louisville, KY and nearby areas.",
};

async function getLandingPageData() {
  // Import and use the same data fetching as home page
  const { getLandingPageData } = await import("@/lib/data");
  try {
    const data = await getLandingPageData();
    if (!data) {
      notFound();
    }
    return data;
  } catch (error) {
    console.error('Error fetching landing page data:', error);
    notFound();
  }
}

export default async function AboutUsPage() {
  const landingPageData = await getLandingPageData();

  if (!landingPageData) {
    notFound();
  }

  return (
    <Layout
      title="About D & K Tile Installation | Skilled Bathroom Remodeling or Restoration Contractor"
      description="Explore why homeowners trust D & K Tile Installation for expert tile flooring, remodeling & custom tile services in Louisville, KY and nearby areas."
      theme={landingPageData.themeData}
      seoData={landingPageData.seoData}
      landingPageData={landingPageData}
    >
      <Banner title="About Us" slotName="about-hero" />
      <main>
        <AboutSectionLocal />
        <ServiceHighlightsLocal />
        {landingPageData.content.faq && (
          <FAQSection 
            title={landingPageData.content.faq.title}
            description={landingPageData.content.faq.description}
            questions={landingPageData.content.faq.questions}
            themeData={landingPageData.themeData}
          />
        )}
        <FooterSection 
          footerTitle={landingPageData.seoData.title}
          socialsList={(landingPageData.businessData.socialLinks || []).map(s => ({ name: s.platform, url: s.url }))}
          originCity={landingPageData.businessData.address?.city || ''}
          workingScope={landingPageData.businessData.serviceAreas && landingPageData.businessData.serviceAreas.length
            ? `serving ${Array.from(new Set(landingPageData.businessData.serviceAreas.map(a => a.region))).filter(Boolean).join(', ')}`
            : ''}
          contactEmail={landingPageData.businessData.email}
          agencyName={landingPageData.businessName}
          currentYear={new Date().getFullYear()}
          themeData={landingPageData.themeData}
          businessName={landingPageData.businessName}
          businessData={landingPageData.businessData}
        />
      </main>
    </Layout>
  );
}
