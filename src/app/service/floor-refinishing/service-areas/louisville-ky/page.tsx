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
  title: 'Skilled & Certified #1 Floor Refinishing Contractor in Louisville, KY | D & K Tile',
  description: 'We are the premier floor refinishing company serving Louisville. We restore worn floors with precision, quality materials, and long-lasting results. Call now for a free estimate!',
  alternates: {
    canonical: 'https://www.dktileinstallation.com/service/floor-refinishing/service-areas/louisville-ky',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Skilled & Certified #1 Floor Refinishing Contractor in Louisville, KY | D & K Tile',
    description: 'We are the premier floor refinishing company serving Louisville. We restore worn floors with precision, quality materials, and long-lasting results. Call now for a free estimate!',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Expert Floor Refinishing Services in Louisville, KY | D & K Tile',
    description: 'D & K Tile LLC offers professional floor refinishing services in Louisville, KY.',
  },
};

export const revalidate = 60;

// Data variables
const SERVICE_DATA = {
  title: "Certified & Professional #1 Residential or Commercial Buildings Floor Refinishing Services Contractor Louisville KY",
  areaLabel: "Louisville, KY",
  description:
    "D&K Tile Installation provides professional and affordable flooring refinishing for homes and offices. As certified renovation specialists, we offer trusted kitchen and bathroom floor refinishing across Louisville, KY. Get skilled, 24/7 service from your local #1 floor refinishing contractor.",
  subheading: "Revive Your Floors with D & K Tile",
  bullets: [
    {
      title: "Friendly Agents",
      description:
        "D&K Tile Installation features friendly, skilled bedroom floor refinishing services contractors dedicated to your home's beauty.",
    },
    {
      title: "Quick Response",
      description:
        "Our local and trusted home or offices flooring refinishing services ensure rapid, professional Louisville solutions.",
    },
    {
      title: "24/7 Support",
      description:
        "Access local and certified no.1 24/7 old or new flooring refinishing services whenever you need.",
    },
  ],
};

const INTRO_SECTION = {
  title:
    "Are You Looking for a Professional and Award-Winning Wooden Floor Refinishing Services Contractor in Louisville, KY?",
  paragraphs: [
    "If your floors have lost their luster, D&K Tile Installation is here to restore the elegance of your property. As a skilled or professional residential or commercial buildings flooring refinishing services contractor in Louisville, KY, we understand that your floors are a foundational investment. Whether you are dealing with decades-old hardwood or modern materials, our team delivers unmatched craftsmanship. We take pride in being a professional local permanent residential or commercial wooden floor refinishing contractor or agency in Louisville, KY. Our reputation is built on durability and precision, ensuring that every plank we touch looks brand new.As a trusted and premier old or new floor refinishing services contractor, we utilize high-grade finishes and dust-containment technology to protect your environment while reviving your space. To ensure maximum convenience, we operate as a certified mobile unit flooring refinishing specialist services agency or contractor service in Louisville, KY. This means we bring the showroom and the specialized equipment directly to your doorstep, saving you time and hassle. We believe premium quality shouldn’t break the bank, which is why we remain the top choice for local and affordable flooring refinishing services in Louisville, KY. From historic homes to modern office complexes, our certified experts provide the lasting results you deserve.",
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
  title: "Floor Refinishing FAQs",
  description:
    "Get detailed answers about our floor refinishing and restoration services in Louisville, KY.",
  questions: [
    {
      question: "What makes D&K Tile Installation the best choice in Louisville?",
      answer:
        "As a skilled and professional trusted flooring refinishing services contractor in Louisville, KY, we provide certified or trusted local no1 home or offices flooring refinishing services experts. Our award-winning team ensures high-quality, permanent results for every property.",
    },
    {
      question: "Do you offer emergency flooring refinishing services?",
      answer:
        "Yes! We are a trusted and top-rated emergency old or new flooring refinishing services contractor or company expert. Our local and certified no1 24/7 old or new flooring refinishing services contractor team is always ready to help.",
    },
    {
      question: "Are your bathroom refinishing services affordable?",
      answer:
        "Absolutely. We are an experienced high-qualified affordable bathroom or washroom floor refinishing or restoration services provider company or agency in Louisville, KY. We restore moisture-prone areas using professional-grade sealants while keeping our rates highly competitive for local homeowners.",
    },
    {
      question: "Can you refinish both residential and commercial buildings?",
      answer:
        "Yes, we are a skilled & professional residential or commercial buildings flooring refinishing services specialist company or contractor. From private homes to large office complexes, we handle skilled or trusted home or offices buildings all types flooring refinishing services.",
    },
    {
      question: "What types of flooring materials do you specialize in?",
      answer:
        "We are certified or award-winning wooden or tiles flooring refinishing services experts contractors. Whether you need a professional local permanent residential or commercial wooden floor refinishing contractor or vinyl restoration, our D&K Tile Installation experts deliver perfection.",
    },
  ],
};


const SERVICE_AREAS = {
  title: "Serving All of Kentucky Area",
  areas: [
    {
      city: "Louisville",
      region: "KY",
      description: "Expert Floor Refinishing Services - Complete floor restoration and refinishing throughout Louisville"
    },
  ]
};

const CTA_DATA = {
  heading:
    "D&K Tile Installation - Your Trusted Premier No1 Floor Refinishing or Refinishing Services Expert Contractor, Company, Agency, Louisville KY",
  subHeading: "",
  description:
    "D&K Tile Installation is your local and trusted home or offices flooring refinishing services leader. As a certified renovation services specialist, we provide professional and affordable flooring refinishing across Louisville. Trust our skilled residential or commercial buildings flooring refinishing services for 24/7, high-quality results.",
  ctaButton: {
    label: "Get a Free Quote",
    href: "/contact-us",
  },
  backgroundImage: {
    src: "/images/unnamed (1).jpg",
    alt: "Professional floor refinishing and restoration services in Louisville, KY",
  },
  overlayText:
    "D & K Tile LLC delivers expert floor restoration solutions designed specifically for Louisville residents and businesses. From hardwood floor refinishing to tile floor restoration, our professional crew ensures beautiful, lasting results every time.",
};



const SERVICES_CONTENT = {
  title: "Our Services",
  description: `D&K Tile Installation provides professional and affordable flooring refinishing services across Louisville, KY. As a certified renovation specialist, we offer skilled residential or commercial buildings flooring refinishing. From local and trusted bathroom or kitchen floor refinishing to 24/7 emergency restoration, we deliver permanent, high-quality results for every surface.`,
 service:[
  {
    heading:"Hire Now Most Trusted Old or New Wooden or Tiles Flooring Refinishing Services Contractor Louisville KY",
    
description:"Revitalize your property’s foundation with D&K Tile Installation, the region’s premier choice for floor restoration. As a skilled permanent residential or commercial buildings wooden or vinyl flooring refinishing services contractor in Louisville, KY, we handle everything from historic hardwood to modern tile. Our team understands that old doesn't mean done. We specialize in stripping away years of wear and tear to reveal the natural beauty hidden beneath.Whether you are managing a high-traffic retail space or a cozy family home, our methods ensure a long-lasting, durable finish. We pride ourselves on being premier and skilled on-time full home wooden or tiles flooring refinishing services experts in Louisville, KY. By choosing us, you are investing in a seamless process that minimizes disruption to your daily life. From the initial inspection to the final coat of sealant, our commitment to quality remains unmatched in the Kentucky flooring industry.",
 },
{
 heading:"Get the Local & Trusted Permanent 24/7 Bedrooms or Drawing Rooms Flooring Refinishing Services Contractor Louisville KY",

description:"Your private living spaces deserve specialized care that only a professional certified 24/7 vinyl or wooden flooring refinishing services contractor or agency in Louisville, KY, can provide. At D&K Tile Installation, we focus on the fine details that make bedrooms and drawing rooms feel luxurious and inviting. We recognize that flooring emergencies or tight renovation schedules don't always happen during business hours, which is why our local experts are available 24/7 to meet your needs.We use eco-friendly, low-odor finishes that are safe for your family and pets, ensuring your most intimate rooms are ready for use quickly. Our permanent philosophy means we don't just provide a temporary shine; we provide a structural restoration that stands the test of time. Trust our certified team to deliver the highest standard of craftsmanship for your Louisville home, ensuring every inch of your floor reflects your personal style and high standards."
}
  ]
};



const OVERLAY_CARD_SECTION = {
  heading:
    "Looking for a Skilled and Top-Rated Residential or Commercial Buildings All Type Flooring Refinishing Services Contractor or Company Louisville KY?",
  description: `When it comes to the longevity and aesthetic appeal of your property, you need a partner who understands every grain and tile. D&K Tile Installation stands as the premier choice for property owners seeking a skilled & professional residential or commercial buildings flooring refinishing services specialist company or contractor in Louisville, KY. Our team doesn't just surface-clean; we provide deep, structural restoration that brings dull surfaces back to life. We specialize in everything from historical hardwoods to modern high-traffic commercial flooring, ensuring a flawless finish every time. As a trusted and top-rated emergency old or new flooring refinishing services contractor or company expert in Louisville, KY, we are ready to respond when you need us most.
Whether you’ve experienced unexpected damage or are preparing for a major grand opening, our rapid-response team ensures your floors are pristine. We are proud to be a certified or award-winning wooden or tiles flooring refinishing services experts contractor in Louisville, KY, recognized for our attention to detail and commitment to using the industry’s most durable materials. Choosing a skilled or trusted home or offices buildings all types flooring refinishing services contractor or company means choosing peace of mind. From the initial consultation to the final reveal, D&K Tile Installation delivers excellence. We cater to all environments, ensuring that your residential warmth or commercial professionalism is reflected in your floors.`,
  backgroundImage: {
    src: "/images/unnamed (3).jpg",
    alt: "Professional floor refinishing and restoration services in Louisville, KY",
  },
  secondImage: {
    src: "/images/unnamed (4).jpg",
    alt: "Expert floor restoration team working on residential project in Louisville, KY",
  },
};



const SERVICE_DETAIL_SECTION = {
  row1: {
    heading:
      "Certified or Trusted Local No1 Home or Offices Flooring Refinishing Services Experts Louisville KY",
    description:
      "When you need high-quality restoration, D&K Tile Installation is the premier choice for property owners across the region. We are recognized as the certified or trusted local no1 home or offices flooring refinishing services experts in Louisville, KY, providing long-lasting solutions that enhance the value and beauty of your space. Whether you are managing a busy corporate headquarters or a high-traffic family home, our specialized equipment and dust-free techniques ensure a flawless finish that stands the test of time. Beyond general living areas, we pride ourselves on being an experienced high-qualified affordable bathroom or washroom floor refinishing or restoration services provider company or agency in Louisville, KY.Bathrooms require specific attention to moisture resistance and grout integrity. Our team utilizes industrial-grade sealants and precision techniques to revive tired tiles and worn hardwood in these sensitive areas. We combine years of field experience with affordable pricing models to ensure you don't have to sacrifice quality for cost. From deep cleaning and regrouting to full-scale sanding and resealing, our comprehensive approach guarantees a like-new appearance. Trust D&K Tile Installation to handle your most challenging floor projects with the professionalism and care that only a local award-winning expert can provide.",
    image: "/images/unnamed (6).jpg",
    alt: "Professional hardwood floor refinishing and restoration services in Louisville, KY",
  },
  row2: {
    heading: "Our Services Areas for Floor Refinishing Services",
    description:
      "D&K Tile Installation is proud to be the premier provider of professional floor restoration throughout the entire Jefferson County region. Our dedicated team brings expert craftsmanship to every corner of Louisville, KY, ensuring that homeowners and business managers alike have access to top-tier floor care. We understand the diverse architectural landscape of our city, from the historic charm of Old Louisville and the Highlands to the modern developments in East End and St. Matthews. Whether you are located in the bustling downtown business district or a quiet suburban neighborhood like Fern Creek or Jeffersontown, our mobile units are fully equipped to reach you promptly.As a certified or trusted local no1 home or offices flooring refinishing services experts in Louisville, KY, we have built a reputation for reliability across all local zip codes. We don't just limit ourselves to the city center; our service radius extends to provide the most experienced high-qualified affordable bathroom or washroom floor refinishing or restoration services provider company or agency in Louisville, KY to the surrounding communities. No matter where your property is situated, you can count on our skilled technicians to deliver on-time, high-quality results that breathe new life into your space.",
    image: "/images/unnamed (7).jpg",
    alt: "Expert floor refinishing and restoration services in Kentucky",
  },
  row3: {
    heading:
      "Why Choose D&K Tile Installation for Your Buildings Floor Refinishing Services Louisville KY?",
    description:
      "Choosing the right partner for your property's restoration is essential for ensuring long-term value and aesthetic appeal. D&K Tile Installation stands out as the premier choice because we combine years of technical expertise with a deep commitment to the local community. As a skilled and professional trusted flooring refinishing services contractor in Louisville, KY, we understand that every floor—whether it is historic hardwood or modern tile—requires a customized approach. We don’t believe in one size fits all solutions; instead, we analyze the specific wear patterns and material needs of your building to provide a finish that is as durable as it is beautiful.Our reputation in the region is built on transparency, punctuality, and superior craftsmanship. When you choose D&K Tile Installation, you are investing in a seamless experience from the initial consultation to the final walkthrough. We utilize industrial-grade, eco-friendly finishes that protect your indoor air quality while providing a rock-hard protective layer against daily foot traffic. For those seeking a skilled and professional trusted flooring refinishing services contractor in Louisville, KY, our track record of success in both residential homes and high-profile commercial offices makes us the most reliable name in the industry.",
    image: "/images/unnamed (9).jpg",
    alt: "D & K Tile floor refinishing team working on residential project in Louisville, KY",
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
