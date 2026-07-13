
import Layout from "@/components/Layout";
import ServiceAreaHeroSection from "@/sections/ServiceAreaHeroSection";
import ServiceAreaIntroSection from "@/sections/ServiceAreaIntroSection";
import ServiceAreaDetailSection from "@/sections/serviceAreaDetailSection";
import ServiceAreasSectionRedesigned from "@/sections/ServiceAreasSection";
import ServiceAreaServicesSection from "@/sections/ServiceAreaServicesSection";
import CTASection from "@/sections/CTASection";
import ServiceOverlayCardSection from "@/sections/ServiceOverlayCardSection";
import FAQSection from "@/sections/FAQSection";
import FooterSection from "@/sections/FooterSection";
import { fetchLandingPageForSSG } from "@/lib/database";
import { LandingPageData } from "@/types/template";
import { Metadata } from "next";

// Page metadata
export const metadata: Metadata = {
  title: 'Hire Now Full Home Remodeling or Renovation Services Contractor or Agency in Louisville, KY',
  description: 'Looking for trusted home renovation experts in Louisville, KY? D&K Tile Installation delivers professional, affordable remodeling services—from kitchen and bathroom upgrades to complete home renovations. Our skilled local team provides quality craftsmanship and reliable 24/7 service.',
  alternates: {
    canonical: 'https://www.dktileinstallation.com/service/home-remodeling/service-areas/louisville-ky',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Hire Now Full Home Remodeling or Renovation Services Contractor or Agency in Louisville, KY',
    description: 'Looking for trusted home renovation experts in Louisville, KY? D&K Tile Installation delivers professional, affordable remodeling services—from kitchen and bathroom upgrades to complete home renovations. Our skilled local team provides quality craftsmanship and reliable 24/7 service.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Expert Home Remodeling Services in Louisville, KY | D & K Tile',
    description: 'D & K Tile LLC offers professional home remodeling services in Louisville, KY.',
  },
};

export const revalidate = 60;

// Data variables
const SERVICE_DATA = {
  title: "Certified & Professional #1 Full Home Remodeling Services Contractor Louisville KY",
  areaLabel: "Louisville, KY",
  description:
    "Looking for the #1 home renovation specialist? D&K Tile Installation provides certified, professional, and affordable remodeling across Louisville, KY. From skilled kitchen and washroom upgrades to 24/7 emergency renovations, our local team delivers trusted quality for every old or new project.",
  subheading: "Transform Your Home with D&K Tile",
  bullets: [
    {
      title: "Friendly Agents",
      description:
        "Our approachable experts at D&K Tile Installation provide personalized, professional guidance for your Louisville remodeling.",
    },
    {
      title: "Quick Response",
      description:
        "Get fast, reliable service today. Our local team ensures rapid turnarounds for all your home renovations.",
    },
    {
      title: "24/7 Support",
      description:
        "We offer 24/7 assistance, providing certified emergency remodeling and trusted support whenever your home needs it.",
    },
  ],
};

const INTRO_SECTION = {
  title:
    "Are You Looking for a Professional and Award-Winning Full Home Remodeling or Renovation Services Contractor or Agency in Louisville, KY?",
  paragraphs: [
    "Look no more than D&K Tile Installation. As a skilled or professional full home remodeling services contractor in Louisville, KY, we specialize in turning outdated houses into modern masterpieces. Whether you are planning a complete overhaul or a targeted update, our team delivers unmatched craftsmanship and attention to detail. We take pride in being a professional local permanent washroom or kitchen remodeling contractor or agency in Louisville, KY. Our experts understand that the kitchen and bathroom are the heart of your home, requiring functional design and durable materials. As a trusted and premier home washroom renovation contractor, we use high-end techniques to ensure your wet areas are both beautiful and leak-proof.For those requiring specialized care, we operate as a certified mobile unit home remodeling specialist services agency or contractor service in Louisville, KY, bringing our tools and expertise directly to your doorstep with efficiency. We also understand that accidents happen; that's why we offer local and affordable emergency home drawing room renovation services to restore your living space quickly after unexpected damage. At D&K Tile Installation, we combine local reliability with world-class standards. From the initial consultation to the final walkthrough, our mission is to provide Louisville homeowners with seamless, high-quality, and affordable renovation solutions.",
  ],
};



const FOOTER_SECTION = {
  footerTitle: "D & K Tile LLC",
  socialsList: [
    { name: "Facebook", url: "https://facebook.com" },
    { name: "Twitter", url: "https://twitter.com" },
    { name: "Instagram", url: "https://instagram.com" },
  ],
  originCity: "Louisville",
  workingScope: "KY",
  contactEmail: "contact@dktilellc.com",
  agencyName: "D & K Tile LLC",
};

const FAQ_SECTION = {
  title: "Home Remodeling FAQs",
  description:
    "Get detailed answers about our home remodeling and renovation services in Louisville, KY.",
  questions: [
    {
      question: "What services does D&K Tile Installation offer in Louisville?",
      answer:
        "We are a skilled and professional home remodeling services contractor in Louisville, KY, specializing in full home renovations. Our expert team handles everything from custom kitchen and bathroom tiling to complete bedroom and drawing room structural upgrades for local homeowners.",
    },
    {
      question: "Are your remodeling services certified and insured?",
      answer:
        "Yes! As a certified or award-winning full home renovation services experts contractor, we prioritize safety and quality. D&K Tile Installation is fully licensed and insured, ensuring every project in Louisville meets the highest professional standards and local building codes.",
    },
    {
      question: "Do you provide emergency remodeling services in Louisville?",
      answer:
        "Absolutely. We are a professional certified 24/7 home remodeling services contractor or agency. Whether you face unexpected damage or urgent repair needs, our local mobile unit is available around the clock to provide trusted, high-quality restoration services whenever you need.",
    },
    {
      question: "How affordable are your renovation services?",
      answer:
        "We pride ourselves on being an experienced high-qualified affordable home remodeling or renovation services provider. D&K Tile Installation offers competitive pricing and transparent quotes, ensuring Louisville residents receive premium craftsmanship and durable materials without exceeding their project budget.",
    },
    {
      question: "How long does a typical kitchen or bathroom remodel take?",
      answer:
        "Timelines vary by project size, but as premier and skilled on-time kitchen or bathroom remodeling experts, we focus on efficiency. We provide clear schedules and work diligently to complete your Louisville home transformation quickly while maintaining our #1 quality standards.",
    },
  ],
};


const SERVICE_AREAS = {
  title: "Serving All of Kentucky Area",
  areas: [
    {
      city: "Louisville",
      region: "KY",
      description: "Expert Home Remodeling Services - Complete home renovations and remodeling throughout Louisville"
    },
    {
      city: "Lexington",
      region: "KY",
      description: "Premium kitchen and bathroom remodeling services in Lexington"
    },
    {
      city: "Bowling Green",
      region: "KY", 
      description: "Expert home renovations and room additions in Bowling Green"
    },
    {
      city: "Covington",
      region: "KY",
      description: "Complete home remodeling solutions for Covington residents"
    },
    {
      city: "Richmond",
      region: "KY",
      description: "Specialized home renovation services for Richmond properties"
    },
    {
      city: "Florence",
      region: "KY",
      description: "Professional home remodeling and renovations in Florence"
    }
  ]
};

const CTA_DATA = {
  heading:
    "D&K Tile Installation - Your Trusted Premier No1 Home Remodeling or Renovation Services Expert Contractor, Company, Agency, Louisville KY",
  subHeading: "",
  description:
    "Experience excellence with D&K Tile Installation, Louisville's #1 trusted agency for premier home renovations. As a certified 24/7 home remodeling services contractor, we deliver professional, affordable, and skilled transformations for kitchens and washrooms. Choose our local experts for high-quality, permanent results today!",
  ctaButton: {
    label: "Get a Free Quote",
    href: "/contact-us",
  },
  backgroundImage: {
    src: "/images/unnamed (17).jpg",
    alt: "Professional home remodeling and renovation services in Louisville, KY",
  },
  overlayText:
    "D&K Tile Installation delivers expert home transformation solutions designed specifically for Louisville residents and businesses. From kitchen renovations to whole-home remodeling, our professional crew ensures beautiful, lasting results every time.",
};



const SERVICES_CONTENT = {
  title: "Our Services",
  description: `At D&K Tile Installation, we provide the #1 skilled or professional full home remodeling services contractor expertise in Louisville, KY. From professional local permanent washroom or kitchen remodeling to certified mobile unit home remodeling specialist services, our local team delivers high-quality, affordable solutions for every room.`,
 service:[
  {
    heading:"Hire Now Most Trusted Old or New Home Remodeling Services Contractor Louisville KY",
    
description:"When it's time to revitalize your property, you need a partner who understands the DNA of Kentucky homes. D&K Tile Installation stands out as the skilled permanent mobile unit home remodeling services contractor in Louisville, KY, bringing elite craftsmanship directly to your doorstep. Whether you are restoring a historic \"Old Louisville\" gem or updating a modern suburban build, we provide the structural integrity and aesthetic finesse your project deserves.As a professional certified 24/7 home remodeling services contractor or agency, we recognize that home improvements don't always follow a 9-to-5 schedule. Our team is equipped to handle comprehensive structural changes, floor plan reconfigurations, and high-end finishes with precision. We pride ourselves on being the most trusted name for full-scale transformations, ensuring every \"old or new\" project is handled with the same level of care, durability, and local expertise that Louisville homeowners have come to rely on for years.",
 },
{
 heading:"Get the Local & Trusted Permanent 24/7 Home Kitchen or Bathroom Remodeling Services Contractor Louisville KY",

description:"The kitchen and bathroom are the most vital spaces in your home, demanding both beauty and high-performance functionality. D&K Tile Installation is recognized as the premier and skilled on-time kitchen or bathroom remodeling or renovation services experts in the region. We focus on seamless installations, from custom cabinetry and luxury tiling to modern plumbing fixtures that stand the test of time.Choosing us means hiring a professional certified 24/7 home remodeling services contractor or agency in Louisville, KY that prioritizes your timeline and budget. We eliminate the stress of renovation by offering permanent solutions that prevent leaks, maximize space, and increase your property value. Our \"on-time\" guarantee ensures your daily routine is restored quickly, while our 24/7 availability means we are always here to address your remodeling needs. Trust Louisville's local specialists to deliver a kitchen or bathroom that blends comfort with sophisticated, long-lasting design."
}
  ]
};



const OVERLAY_CARD_SECTION = {
  heading:
    "Looking for a Skilled and Top Rated Full Home Renovation Services Contractor or Company Louisville KY?",
  description: `If you are searching for a skilled and top rated full home renovation services contractor or company in Louisville, KY, your search ends with D&K Tile Installation. We are proud to be a skilled & professional home remodeling or renovation specialist company or contractor in Louisville, KY, dedicated to transforming your vision into reality. Whether you own a historic property or a modern build, our team brings precision to every square inch of your home. As a trusted and top rated emergency old or new home remodeling services contractor or company expert in Louisville, KY, we understand that some projects can't wait. We provide rapid, reliable solutions to restore the beauty and safety of your living space.
Our reputation is built on being a certified or award winning full home renovation services experts contractor in Louisville, KY, ensuring that every project meets the highest industry standards for durability and design. Choosing a skilled or trusted home remodeling services contractor or company is the most important step in protecting your investment. At D&K Tile Installation, we combine local expertise with premium materials to deliver results that last. From initial concepts to the final tile placement, our Louisville-based team ensures a seamless, stress-free renovation experience. Contact us today to start your journey toward a more beautiful, functional, and high-value home.`,
  backgroundImage: {
    src: "/images/unnamed (18).jpg",
    alt: "Professional home remodeling and renovation services in Louisville, KY",
  },
  secondImage: {
    src: "/images/unnamed (19).jpg",
    alt: "Expert home renovation team working on residential project in Louisville, KY",
  },
};



const SERVICE_DETAIL_SECTION = {
  row1: {
    heading:
      "Certified Local Kitchen & Bathroom Renovation Experts Louisville, KY",
    description:
      "When it comes to the beauty and functionality of your home, your kitchen and bathrooms play a critical role. D & K Tile LLC stands as the certified local kitchen and bathroom renovation experts in Louisville, KY. We understand that these spaces require more than just cosmetic updates; they require expertise in plumbing, electrical work, and modern design trends. As a reliable & trusted home remodeling contractor or agency, we specialize in turning outdated kitchens and bathrooms into modern, luxurious spaces. Our team utilizes advanced techniques for cabinet installation, countertop fabrication, tile work, and fixture installation, ensuring beautiful, lasting results.We take pride in being a professional and skilled trusted home remodeling contractor, offering tailored solutions for every unique home layout in the Louisville area. Choosing D & K Tile means choosing a certified and licensed home remodeling services provider in Louisville, KY. We don't just renovate rooms; we transform your daily living experience. Our commitment to being a local home remodeling services contractor ensures you receive premium craftsmanship at competitive prices. Contact us today to transform your home with the most trusted experts in the region.",
    image: "/images/unnamed (20).jpg",
    alt: "Professional kitchen and bathroom renovation services in Louisville, KY",
  },
  row2: {
    heading: "Why Choose D&K Tile Installation for Your Home Remodeling or Renovation Services Louisville KY?",
    description:
      "Choosing the right partner for your property transformation is a major decision. You deserve a skilled and professional trusted home remodeling or renovation services contractor in Louisville, KY, who treats your house like their own. At D&K Tile Installation, we have spent years refining a process that prioritizes durability, transparent communication, and high-end aesthetics. Whether you are looking to modernize a dated kitchen or perform a complete structural overhaul, our team brings the precision and local expertise required to deliver a No. 1 rated result every time.Choosing D&K Tile Installation means choosing peace of mind. As a premier skilled and professional trusted home remodeling or renovation services contractor in Louisville, KY, we understand the unique architectural demands of our local neighborhoods. We don't just fix spaces; we elevate them using industry-certified techniques and premium materials that stand the test of time. From our 24/7 availability to our on-time project completion guarantee, we eliminate the common headaches associated with construction. Our commitment to being Louisville’s most reliable agency is reflected in our meticulous attention to detail and our passion for creating beautiful, functional homes that our clients are proud to show off.",
    image: "/images/unnamed (21).jpg",
    alt: "Expert home remodeling and renovation services in Kentucky",
  },
  row3: {
    heading:
      "Our Services Areas for Home Remodeling Services",
    description:
      "At D&K Tile Installation, we are proud to be the premier destination for homeowners seeking elite craftsmanship across the region. Our primary service hub is Louisville, KY, where we have built a reputation for excellence, reliability, and stunning aesthetic transformations. We don't just stop at the city center; our dedicated mobile units extend our reach to provide comprehensive coverage throughout the entire Louisville, KY metropolitan area and its surrounding neighborhoods. Whether you are located in the heart of the Highlands, the historic streets of Old Louisville, or the growing communities in the East End, our team is ready to deliver world-class renovations to your doorstep.As a locally owned and operated company, we understand the specific architectural styles and building codes unique to Louisville, KY. This local expertise allows us to provide tailored remodeling solutions that respect the integrity of your home while introducing modern functionality. From suburban kitchen overhauls to urban bathroom updates, our mission is to ensure every resident in our service area has access to No. 1 rated, certified, and affordable remodeling experts. No matter where you are located in the greater Louisville, KY area, you can trust us to arrive on time and fully equipped to handle your old or new home project with unmatched professional care.",
    image: "/images/unnamed (22).jpg",
    alt: "D & K Tile home remodeling team working on residential project in Louisville, KY",
  },
};


async function getLandingPageData(): Promise<LandingPageData> {
  const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID;
  const id = process.env.NEXT_PUBLIC_ID;

  if (!templateId || !id) {
    throw new Error(
      "Missing required environment variables: NEXT_PUBLIC_TEMPLATE_ID, NEXT_PUBLIC_ID"
    );
  }

  const landingPageData = await fetchLandingPageForSSG(templateId, id);

  if (!landingPageData) {
    throw new Error(
      `Landing page not found: templateId=${templateId}, id=${id}`
    );
  }

  return landingPageData;
}

export default async function JunkRemovalPhoenixPage() {
  const landingPageData = await getLandingPageData();
  const servicesImages = landingPageData.images?.filter((img) => img.slotName.includes("services")) || [];
  
  const customTheme = {
    ...landingPageData.themeData,
    primaryColor: '#A34337',
    secondaryColor: '#EFDB9A'
  };

  return (
    <Layout
      title={`${SERVICE_DATA.title} in ${SERVICE_DATA.areaLabel}`}
      description={
        landingPageData.seoData.description ||
        `${SERVICE_DATA.title} services in ${SERVICE_DATA.areaLabel} for residential and commercial properties.`
      }
      theme={customTheme}
    >
      <div style={{ backgroundColor: '#EFDB9A', color: '#A34337' }}>
        <ServiceAreaHeroSection
          serviceName={SERVICE_DATA.title}
          areaLabel={SERVICE_DATA.areaLabel}
          heading={SERVICE_DATA.title}
          subheading={SERVICE_DATA.subheading}
          description={SERVICE_DATA.description}
          images={landingPageData.images || []}
          theme={customTheme}
          bullets={SERVICE_DATA.bullets}
        />
        <ServiceAreaIntroSection
          title={INTRO_SECTION.title}
          paragraphs={INTRO_SECTION.paragraphs}
          theme={customTheme}
        />
        <ServiceAreaServicesSection
          title={SERVICES_CONTENT.title}
          description={SERVICES_CONTENT.description}
          services={SERVICES_CONTENT.service}
          theme={customTheme}
          images={servicesImages}
        />
        <CTASection
          data={CTA_DATA}
          theme={customTheme}
        />
        <ServiceOverlayCardSection
          heading={OVERLAY_CARD_SECTION.heading}
          description={OVERLAY_CARD_SECTION.description}
          backgroundImage={OVERLAY_CARD_SECTION.backgroundImage}
          secondImage={OVERLAY_CARD_SECTION.secondImage}
          theme={customTheme}
        />
        <ServiceAreaDetailSection
          theme={customTheme}
          row1={{
            heading: SERVICE_DETAIL_SECTION.row1.heading,
            description: SERVICE_DETAIL_SECTION.row1.description
          }}
          row1Image={{
            src: SERVICE_DETAIL_SECTION.row1.image,
            alt: SERVICE_DETAIL_SECTION.row1.alt
          }}
          row2={{
            heading: SERVICE_DETAIL_SECTION.row2.heading,
            description: SERVICE_DETAIL_SECTION.row2.description
          }}
          row2Image={{
            src: SERVICE_DETAIL_SECTION.row2.image,
            alt: SERVICE_DETAIL_SECTION.row2.alt
          }}
          row3={SERVICE_DETAIL_SECTION.row3 ? {
            heading: SERVICE_DETAIL_SECTION.row3.heading,
            description: SERVICE_DETAIL_SECTION.row3.description
          } : undefined}
          row3Image={SERVICE_DETAIL_SECTION.row3 ? {
            src: SERVICE_DETAIL_SECTION.row3.image,
            alt: SERVICE_DETAIL_SECTION.row3.alt
          } : undefined}
        />
        <ServiceAreasSectionRedesigned />
        <FAQSection
          title={FAQ_SECTION.title}
          description={FAQ_SECTION.description}
          questions={FAQ_SECTION.questions}
          themeData={customTheme}
        />
        <FooterSection
          footerTitle={FOOTER_SECTION.footerTitle}
          socialsList={FOOTER_SECTION.socialsList}
          originCity={FOOTER_SECTION.originCity}
          workingScope={FOOTER_SECTION.workingScope}
          contactEmail={FOOTER_SECTION.contactEmail}
          agencyName={FOOTER_SECTION.agencyName}
          themeData={customTheme}
          businessName={landingPageData.businessName}
          businessData={landingPageData.businessData}
        />
      </div>
    </Layout>

  );
}
