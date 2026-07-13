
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
  title: 'Hire Now Our Professional Floor Restoration Services Providing Team in Louisville, KY | D & K Tile Installation',
  description: 'Need flooring in Louisville, KY? Call (502) 314-4446 for specialist flooring installation, laminate floor services, and residential flooring install today.',
  alternates: {
    canonical: 'https://www.dktileinstallation.com/service/floor-restoration/service-areas/louisville-ky',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Hire Now Our Professional Floor Restoration Services Providing Team in Louisville, KY | D & K Tile Installation',
    description: 'Need flooring in Louisville, KY? Call (502) 314-4446 for specialist flooring installation, laminate floor services, and residential flooring install today.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Expert Floor Restoration Services in Louisville, KY | D & K Tile',
    description: 'D & K Tile LLC offers professional floor restoration services in Louisville, KY.',
  },
};

export const revalidate = 60;

// Data variables
const SERVICE_DATA = {
  title: "Certified & Professional #1 Residential or Commercial Buildings Floor Restoration Services Contractor Louisville KY",
  areaLabel: "Louisville, KY",
  description:
    "Restore your property's beauty with D&K Tile Installation. As the #1 certified residential and commercial flooring restoration services contractor in Louisville, KY, we provide professional, affordable, and trusted 24/7 renovations for kitchens, bathrooms, and offices. Local experts skilled in bringing old floors back to life.",
  subheading: "Restore Your Floors with D&K Tile",
  bullets: [
    {
      title: "Friendly Agents",
      description:
        "Our local D&K Tile Installation specialists provide professional, courteous service tailored to your flooring needs.",
    },
    {
      title: "Quick Response",
      description:
        "Need an expert? Get a fast, professional estimate for your Louisville home or office floor restoration.",
    },
    {
      title: "24/7 Support",
      description:
        "Certified and trusted flooring restoration assistance is available 24/7 for any urgent Louisville projects.",
    },
  ],
};

const INTRO_SECTION = {
  title:
    "Are You Looking for a Professional and Award-Winning Wooden Floor Restoration or Refinishing Services Contractor or Agency in Louisville, KY?",
  paragraphs: [
    "If your property’s foundation is losing its luster, D&K Tile Installation is the premier choice for restoring elegance to your space. As a professional local permanent residential or commercial wooden floor restoration or refinishing contractor or agency in Louisville, KY, we understand that floors are an investment. Whether you are dealing with decades of wear or recent damage, our team delivers unmatched craftsmanship to every project. We take pride in being a skilled or professional residential or commercial buildings flooring restoration services contractor in Louisville, KY. Our experts utilize advanced techniques to revitalize surfaces, making us the trusted and premier old or new floor restoration services contractor for homeowners and business managers alike.We don't just sand and seal; we breathe new life into your environment with precision and care. For those requiring immediate, on-site expertise, our certified mobile unit flooring restoration specialist services agency or contractor service in Louisville, KY, is fully equipped to handle any challenge. We specialize in providing local and affordable flooring restoration services without compromising on the award-winning quality our clients expect. From historic residential hardwood to expansive commercial floor layouts, we ensure a durable, high-end finish that lasts. Trust Louisville’s best to transform your floors—contact us today for a consultation that combines local reliability with world-class results.",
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
  title: "Floor Restoration FAQs",
  description:
    "Get detailed answers about our floor restoration and repair services in Louisville, KY.",
  questions: [
    {
      question: "How long does the floor restoration process take?",
      answer:
        "Most Louisville, KY residential projects are completed within 2–4 days. D&K Tile Installation focuses on being a premier and skilled on-time full home flooring restoration services expert, ensuring your wooden or vinyl surfaces are ready for use quickly and professionally.",
    },
    {
      question: "Is your flooring restoration service pet and eco-friendly?",
      answer:
        "Yes! As a professional certified 24/7 vinyl flooring restoration services contractor, we use high-quality, low-VOC finishes. Our skilled permanent residential or commercial buildings wooden or vinyl flooring restoration services prioritize the safety of your family, pets, and indoor air quality.",
    },
    {
      question: "Do you provide emergency flooring restoration services in Louisville?",
      answer:
        "Absolutely. We are a trusted and top-rated emergency old or new flooring restoration services contractor company expert. Our certified mobile unit flooring restoration specialist services are available 24/7 to handle urgent water damage or repairs for homes and offices.",
    },
    {
      question: "Can you restore both old hardwood and modern vinyl?",
      answer:
        "Yes. D&K Tile Installation is a skilled or trusted home or offices buildings all types flooring restoration services contractor. Whether it's historic wooden planks or modern luxury vinyl, our skilled & professional flooring restoration services specialists deliver perfect results.",
    },
    {
      question: "How much does floor refinishing cost in Louisville, KY?",
      answer:
        "We offer local and affordable flooring restoration services tailored to your budget. As a high-qualified affordable bathroom or washroom floor restoration provider, we provide transparent, competitive pricing and free estimates for all residential or commercial building restoration projects.",
    },
  ],
};


const SERVICE_AREAS = {
  title: "Serving All of Kentucky Area",
  areas: [
    {
      city: "Louisville",
      region: "KY",
      description: "Expert Floor Restoration Services - Complete floor repair and restoration throughout Louisville"
    },
  ]
};

const CTA_DATA = {
  heading:
    "D&K Tile Installation - Your Trusted Premier No.1 Floor Restoration or Refinishing Services Expert Contractor, Company, Agency, Louisville KY",
  subHeading: "",
  description:
    "D&K Tile Installation is Louisville’s premier, professional certified 24/7 vinyl flooring restoration services contractor or agency. As skilled permanent residential or commercial buildings wooden or vinyl flooring restoration services experts, we provide on-time full home flooring restoration that guarantees elite results.",
  ctaButton: {
    label: "Get a Free Quote",
    href: "/contact-us",
  },
  backgroundImage: {
    src: "/images/unnamed (11).jpg",
    alt: "Professional floor restoration and repair services in Louisville, KY",
  },
  overlayText:
    "D & K Tile LLC delivers expert floor restoration solutions designed specifically for Louisville residents and businesses. From water damage repair to structural floor restoration, our professional crew ensures durable, beautiful results every time.",
};



const SERVICES_CONTENT = {
  title: "Our Services",
  description: `D&K Tile Installation provides premier, skilled permanent residential or commercial buildings wooden or vinyl flooring restoration services in Louisville, KY. From professional certified 24/7 vinyl flooring restoration to specialized bedroom and drawing room refinishing, our skilled on-time full home flooring restoration services experts ensure durable, high-quality results every time.`,
 service:[
  {
    heading:"Hire Now Most Trusted Old or New Wooden or Vinyl Flooring Restoration Services Contractor Louisville KY",
    
description:"Revitalize your property with the experts at D&K Tile Installation. As a skilled permanent residential or commercial buildings wooden or vinyl flooring restoration services contractor in Louisville, KY, we specialize in bringing life back to tired surfaces. Whether you are dealing with century-old hardwood or modern luxury vinyl, our team utilizes industry-leading techniques to erase scratches, scuffs, and fading.We take pride in being the premier and skilled on-time full home flooring restoration services experts in Louisville, KY, ensuring that your renovation project stays on schedule and within budget. Our craftsmen understand the unique needs of different materials, providing deep cleaning, refinishing, and protective coating services that stand the test of time. Don't settle for dull floors when you can work with a professional certified 24/7 vinyl flooring restoration services contractor or agency. We combine local reliability with world-class equipment to ensure your old or new floors look absolutely flawless."
}
  ]
};



const OVERLAY_CARD_SECTION = {
  heading:
    "Looking for a Skilled and Top-Rated Residential or Commercial Buildings All Type Flooring Restoration Services Contractor or Company Louisville KY",
  description: `When your floors lose their luster, you need a partner who understands the science of restoration. D&K Tile Installation is the premier choice for property owners seeking a skilled & professional residential or commercial buildings flooring restoration services specialist company or contractor in Louisville, KY. Our team doesn't just clean; we meticulously revive every surface type, from historic hardwoods to modern composites, ensuring your space regains its original grandeur. As a trusted and top-rated emergency old or new flooring restoration services contractor or company expert, we recognize that floor damage doesn't wait for business hours. Whether you are dealing with wear-and-tear or unexpected damage, our certified or award-winning flooring restoration services experts contractor in Louisville, KY, provides the technical precision required for high-end results.We leverage advanced equipment and eco-friendly refinishing agents to deliver a finish that is both beautiful and resilient. Homeowners and business managers alike rely on us as the skilled or trusted home or offices buildings all types flooring restoration services contractor or company. From expansive corporate lobbies to cozy residential bedrooms, we bring a human-first approach to every project, prioritizing your schedule and budget. Don't settle for temporary fixes—invest in permanent quality. Contact Louisville’s most reliable flooring specialists today to schedule your consultation and see why we are the city's #1 rated restoration agency.`,
  backgroundImage: {
    src: "/images/unnamed (12).jpg",
    alt: "Professional floor restoration and repair services in Louisville, KY",
  },
  secondImage: {
    src: "/images/unnamed (13).jpg",
    alt: "Expert floor restoration team working on residential project in Louisville, KY",
  },
};



const SERVICE_DETAIL_SECTION = {
  row1: {
    heading:
      "Why Choose D&K Tile Installation for Your Buildings Floor Restoration Services Louisville KY?",
    description:
      "Choosing the right partner for your property is about more than just a quick fix; it’s about preserving your investment. D&K Tile Installation has earned its reputation as the skilled and professional trusted flooring restoration services contractor in Louisville, KY, by consistently delivering high-caliber results that stand the test of time. We don't just treat the surface; we evaluate the structural integrity of your floors to ensure a restoration that is as durable as it is beautiful. Our commitment to excellence is what sets us apart from the competition. As a skilled and professional trusted flooring restoration services contractor in Louisville, KY, we utilize cutting-edge dust-containment systems and eco-friendly finishes that protect your indoor air quality while revitalizing your space.Whether you are a homeowner looking to restore a historic drawing room or a business manager needing to refresh a high-traffic commercial lobby, D&K Tile Installation provides the specialized equipment and technical mastery required for every material, from delicate wood grains to heavy-duty vinyl. Choosing us means choosing reliability. We pride ourselves on transparent pricing, on-time project completion, and a clean-as-we-go philosophy that minimizes disruption to your daily life or business operations. When you hire D&K Tile Installation, you are partnering with a local team that understands the unique climate challenges of Louisville, KY, ensuring your floors are prepared to handle humidity and temperature shifts for years to come. Trust the experts who prioritize your vision and your floor's longevity.",
    image: "/images/unnamed (14).jpg",
    alt: "Professional water damage floor repair and restoration services in Louisville, KY",
  },
  row2: {
    heading: "Certified or Trusted Local No.1 Home or Offices Flooring Restoration Services Experts Louisville KY",
    description:
      "When you need the absolute best for your property, D&K Tile Installation stands out as the certified or trusted local no1 home or offices flooring restoration services experts in Louisville, KY. We understand that high-traffic areas in both residential and commercial buildings require specialized care to maintain their durability and aesthetic appeal. Our mission is to provide permanent solutions that transform worn-out surfaces into pristine features of your interior design. Specializing in moisture-heavy environments, we are recognized as the most experienced high-qualified affordable bathroom or washroom floor restoration or refinishing services provider company or agency in Louisville, KY. Bathrooms require a unique technical approach to ensure that restoration isn't just cosmetic, but also protective against water damage and mold.Our team utilizes industrial-grade sealants and precision refinishing techniques to ensure your tile, stone, or vinyl surfaces remain slip-resistant and visually stunning for years to come. As the leading certified or trusted local no1 home or offices flooring restoration services experts, we pride ourselves on being Louisville, KY’s top choice for both old and new floor challenges. Whether you are managing a corporate office renovation or a private home upgrade, our experienced high-qualified affordable bathroom or washroom floor restoration or refinishing services ensure you don't have to choose between quality and cost. Experience the difference that local expertise and an award-winning commitment to excellence can make for your floors today.",
    image: "/images/unnamed (15).jpg",
    alt: "Expert floor restoration and repair services in Kentucky",
  },
  row3: {
    heading:
      "Our Services Areas for Floor Restoration Services",
    description:
      "D&K Tile Installation is proud to be the premier provider of professional flooring solutions across the entire Louisville, KY metropolitan area. As the region’s certified or trusted local no1 home or offices flooring restoration services experts, we have strategically positioned our mobile units to ensure rapid response times for every neighborhood. Whether you are located in the heart of the historic Highlands, the bustling business districts of Downtown, or the growing residential communities of East End, our team is ready to restore your property’s value. Our coverage extends to all major zip codes in Louisville, KY, including St. Matthews, Jeffersontown, Middletown, and Shively. We understand that local homeowners and business managers need a skilled or professional residential or commercial buildings flooring restoration services specialist company or contractor that truly knows the local architecture and climate needs.From restoring moisture-damaged bathroom floors in older suburban homes to refinishing expansive hardwood surfaces in modern corporate offices, our reach is as comprehensive as our expertise. We don't just serve the city center; our experienced high-qualified affordable bathroom or washroom floor restoration or refinishing services are available to clients throughout Jefferson County and surrounding vicinities. If you are searching for the most trusted old or new wooden or vinyl flooring restoration services contractor in Louisville, KY, look no further than D&K Tile Installation. We bring elite craftsmanship directly to your doorstep, ensuring every corner of our community has access to award-winning floor care.",
    image: "/images/unnamed (16).jpg",
    alt: "D & K Tile floor restoration team working on residential project in Louisville, KY",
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
