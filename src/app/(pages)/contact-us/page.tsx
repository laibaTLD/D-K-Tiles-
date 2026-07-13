import { Metadata } from "next";
import { notFound } from "next/navigation";
import Layout from "@/components/Layout";
import Banner from "../../../components/Banner";
import FooterSection from "@/sections/FooterSection";
import MapAltSection from "./sections/MapAltSection";
import ContactInfoAltSection from "./sections/ContactInfoAltSection";
import BusinessHoursAltSection from "./sections/BusinessHoursAltSection";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Reach Out for Help and Support | D & K Tile Installation",
  description: "Need help or support? Don't hesitate to contact us! We are here to answer your questions and provide the assistance you need.",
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

export default async function ContactUsPage() {
  const landingPageData = await getLandingPageData();

  if (!landingPageData) {
    notFound();
  }

  return (
    <Layout
      title="Contact Us | Reach Out for Help and Support | D & K Tile Installation"
      description="Need help or support? Don't hesitate to contact us! We are here to answer your questions and provide the assistance you need."
      theme={landingPageData.themeData}
      seoData={landingPageData.seoData}
      landingPageData={landingPageData}
    >
      <Banner title="Contact Us" slotName="contact-hero" />
      <main className="bg-gray-50">
        {/* Hero Section with Contact Form */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 w-screen overflow-x-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h1 className="text-heading-1 mb-4">
                  Contact Us
                </h1>
                <p className="text-body-large max-w-2xl mx-auto">
                  We&apos;d love to hear from you. Send us a message and we&apos;ll respond shortly.
                </p>
              </div>
              <div className="max-w-3xl mx-auto">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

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


