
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
  title: 'Bathroom Remodeling Services in Louisville, KY | D & K Tile Installation',
  description: 'Professional bathroom remodeling services in Louisville, KY by D & K Tile Installation. We repair, restore, and revive damaged bathrooms with expert craftsmanship. Call now for a free quote!',
  alternates: {
    canonical: 'https://www.dktileinstallation.com/service/bathroom-remodeling/service-areas/louisville-ky',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Bathroom Remodeling Services in Louisville, KY | D & K Tile Installation',
    description: 'Professional bathroom remodeling services in Louisville, KY by D & K Tile Installation. We repair, restore, and revive damaged bathrooms with expert craftsmanship. Call now for a free quote!',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Expert Bathroom Remodeling Services in Louisville, KY | D & K Tile',
    description: 'D & K Tile LLC offers professional bathroom remodeling services in Louisville, KY.',
  },
};

export const revalidate = 60;

// Data variables
const SERVICE_DATA = {
  title: "Certified & Professional #1 Residential or Commercial Bathroom Remodeling Services Contractor Louisville KY",
  areaLabel: "Louisville, KY",
  description:
    "Experience the perfect blend of luxury and function with D&K Tile Installation. As your local and trusted bathroom remodeling services specialists in Louisville, KY, we provide certified, professional, and affordable renovations. From custom tiling to expert tub installations, we do it right.",
  subheading: "Elevate Your Space with D & K Tile",
  bullets: [
    {
      title: "Friendly Agents",
      description:
        "Our local and trusted bathroom remodeling team at D&K Tile Installation provides expert, person-to-person guidance.",
    },
    {
      title: "Quick Response",
      description:
        "Need professional and affordable bathroom remodeling services? Our Louisville, KY contractors respond fast to every inquiry.",
    },
    {
      title: "24/7 Support",
      description:
        "We offer certified no1 24/7 old or new bathroom remodeling services for every Louisville homeowner's peace.",
    },
  ],
};

const INTRO_SECTION = {
  title:
    "Are You Looking for a Professional and Award-Winning Bathroom or Washroom Remodeling or Renovation Services Contractor or Agency in Louisville, KY?",
  paragraphs: [
    "If you are searching for a skilled or professional residential or commercial bathroom remodeling services contractor in Louisville, KY, look no more than D&K Tile Installation. We have built a reputation as the professional local permanent residential or commercial washroom remodeling contractor or agency that property owners trust for high-end results and unmatched durability. Whether you are updating a master suite or managing a large-scale business renovation, our team delivers excellence every time. As a trusted and premier washroom renovation contractor, we understand that every project requires a unique touch.Our expertise extends beyond standard homes; we are also a certified mobile unit public bathroom remodeling specialist services agency or contractor service, equipped to handle complex layouts and high-traffic facilities with precision. We pride ourselves on using top-tier materials and cutting-edge techniques to ensure your new space is as functional as it is beautiful. Unexpected leaks or damaged fixtures can’t wait. That is why we offer local and affordable emergency bathroom sinks or bath tubs renovation services to get your home back in order quickly. From luxury tile work to essential plumbing upgrades, D&K Tile Installation provides the comprehensive care you deserve. Don't settle for average; choose Louisville’s top-rated specialists for a bathroom that stands the test of time.",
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
  title: "Bathroom Remodeling FAQs",
  description:
    "Get detailed answers about our bathroom remodeling and tile installation services in Louisville, KY.",
  questions: [
    {
      question: "Why choose D&K Tile Installation for my Louisville, KY project?",
      answer:
        "As the skilled and professional trusted bathroom remodeling or renovation services contractor in Louisville, KY, we provide elite craftsmanship. D&K Tile Installation ensures every residential or commercial project meets the highest standards for durability, aesthetic beauty, and long-term value.",
    },
    {
      question: "Do you offer emergency bathroom renovation services in Louisville?",
      answer:
        "Yes! We are a professional certified 24/7 bathroom remodeling or repairing services contractor. Whether you need local and affordable emergency bathroom sinks or bath tubs renovation services, our Louisville, KY team responds quickly to restore your home’s essential functions.",
    },
    {
      question: "Are your bathroom remodeling services certified and insured?",
      answer:
        "Absolutely. We are a certified or award-winning washroom renovation services experts contractor in Louisville, KY. Our team follows strict safety protocols for home or offices buildings bathroom remodeling, ensuring your renovation is handled by skilled and professional trusted local experts.",
    },
    {
      question: "Can you handle commercial bathroom remodeling in Louisville, KY?",
      answer:
        "Yes, we are a skilled & professional residential or commercial buildings bathroom remodeling or renovation specialist company. From office restrooms to certified mobile unit public bathroom remodeling, D&K Tile Installation delivers high-quality results for any Louisville business or commercial facility.",
    },
    {
      question: "How long does a typical bathroom renovation take to complete?",
      answer:
        "Timeline depends on scope, but as a premier and skilled on-time bathroom remodeling or renovation services expert, we prioritize efficiency. Our Louisville, KY contractors work diligently to provide professional local permanent residential or commercial washroom remodeling with minimal disruption.",
    },
  ],
};


const SERVICE_AREAS = {
  title: "Serving All of Kentucky Area",
  areas: [
    {
      city: "Louisville",
      region: "KY",
      description: "Expert Bathroom Remodeling Services - Complete bathroom renovations and tile installation throughout Louisville"
    },
  ]
};

const CTA_DATA = {
  heading:
    "DD&K Tile Installation - Your Trusted Premier No.1 Bathroom Remodeling or Renovation Services Expert Contractor, Company, Agency, Louisville KY",
  subHeading: "",
  description:
    "As Louisville, KY’s top-rated skilled or professional residential or commercial bathroom remodeling services contractor, D&K Tile Installation delivers excellence. We are the trusted and premier washroom renovation contractor providing professional certified 24/7 bathroom remodeling or repairing services. From luxury tiles to emergency bathroom sinks, we guarantee quality.",
  ctaButton: {
    label: "Get a Free Quote",
    href: "/contact-us",
  },
  backgroundImage: {
    src: "/images/gallery-1.jpg",
    alt: "Professional bathroom remodeling and tile installation services in Louisville, KY",
  },
  overlayText:
    "D & K Tile LLC delivers expert bathroom transformation solutions designed specifically for Louisville residents and businesses. From residential bathroom renovations to commercial projects, our professional crew ensures beautiful, lasting results every time.",
};



const SERVICES_CONTENT = {
  title: "Our Services",
  description: `At D&K Tile Installation, we provide skilled or professional residential or commercial bathroom remodeling services in Louisville, KY. From certified bathroom renovation services to local and affordable emergency bathroom sinks or bath tubs renovation, our experts deliver trusted and premier washroom renovation solutions that enhance your home's value.`,
 service:[
  {
    heading:"Hire Now Most Trusted Old or New Bathroom Remodeling Services Contractor in Louisville, KY",
    
description:"When it's time to transform your space, you need a skilled permanent mobile unit residential or commercial bathroom remodeling services contractor in Louisville, KY. At D&K Tile Installation, we specialize in breathing new life into outdated layouts and constructing modern masterpieces from scratch. Whether you are updating a vintage home or launching a new commercial build, our team brings precision to every square inch of tile and cabinetry.Choosing a professional certified 24/7 bathroom remodeling or repairing services contractor or agency ensures that your project stays on track and meets strict safety codes. We don't just flip bathrooms; we engineer them for longevity. From structural reinforcements to high-end aesthetic finishes, our local expertise as a Louisville staple means we understand the specific plumbing and architectural needs of Kentucky properties. Hire the experts who prioritize your vision and deliver a seamless, high-value renovation experience that lasts for decades.",
 },
{
 heading:"Get the Local & Trusted Permanent 24/7 Emergency Bathroom Hot Tubs Remodeling Services Contractor in Louisville, KY",

description:"Disaster doesn't keep business hours, and neither do we. As your premier and skilled on-time water hot tubs bathroom remodeling or renovation services experts, D&K Tile Installation is ready to handle urgent upgrades and luxury installations whenever you need them. If you are facing a leak or a sudden failure, our team acts as a professional certified 24/7 bathroom remodeling or repairing services contractor or agency to secure your home and restore your comfort immediately.Beyond emergencies, we specialize in the technical complexity of hot tub integration. Installing these features requires a skilled permanent mobile unit residential or commercial bathroom remodeling services contractor in Louisville, KY who understands water pressure, electrical safety, and waterproof sealing. We combine rapid response times with elite craftsmanship to ensure your relaxation zone is installed perfectly the first time. For Louisville residents seeking local and trusted service, we provide the permanent solutions and emergency support that keep your bathroom running smoothly 24/7."
}
  ]
};



const OVERLAY_CARD_SECTION = {
  heading:
    "Looking for a Skilled and Top-Rated Residential or Commercial Buildings Bathroom Renovation Services Contractor or Company in Louisville, KY?",
  description: `If you are searching for a skilled & professional residential or commercial buildings bathroom remodeling or renovation specialist company or contractor in Louisville, KY, D&K Tile Installation is your premier choice. We have established ourselves as a trusted and top-rated emergency old or new bathroom remodeling services contractor or company expert in Louisville, KY, known for delivering high-end craftsmanship that stands the test of time. From modern office restrooms to historic home master baths, our team handles every project with surgical precision. As a certified or award-winning washroom renovation services experts contractor in Louisville, KY, we understand that quality and speed are essential.
We specialize in comprehensive solutions, serving as your skilled or trusted home or offices buildings bathroom remodeling services contractor or company. Our expertise ensures that whether you are dealing with a sudden plumbing failure or planning a luxury aesthetic overhaul, the results exceed industry standards. At D&K Tile Installation, we prioritize durability and design. We use the latest moisture-resistant materials and elite tiling techniques to prevent future issues while maximizing your property's value. Don't settle for subpar results when you can work with a local leader dedicated to excellence. Contact us today to transform your residential or commercial space with the most reliable bathroom specialists in Kentucky.`,
  backgroundImage: {
    src: "/images/gallery-2.jpg",
    alt: "Professional bathroom remodeling and tile services in Louisville, KY",
  },
  secondImage: {
    src: "/images/gallery-3.jpg",
    alt: "Expert bathroom renovation team working on residential project in Louisville, KY",
  },
};



const SERVICE_DETAIL_SECTION = {
  row1: {
    heading:
      "Certified or Trusted Local No.1 Home or Offices Washroom Remodeling Services Experts in Louisville, KY",
    description:
      "When it comes to upgrading your property, you deserve the certified or trusted local no1 home or offices washroom remodeling services experts in Louisville, KY. At D&K Tile Installation, we pride ourselves on being the most experienced high-qualified affordable bathroom or washroom remodeling or renovation services provider company or agency in Louisville, KY. We understand that a washroom is more than just a functional space; it is an investment in your property’s value and your daily comfort. Our team at D&K Tile Installation specializes in seamless transitions for both residential and commercial clients. As certified or trusted local no1 home or offices washroom remodeling services experts, we utilize advanced moisture-proofing and precision tile-setting techniques that stand the test of time.Whether you are looking for a sleek, modern update for a corporate office or a cozy, spa-like atmosphere for your master bath, we are the experienced high-qualified affordable bathroom or washroom remodeling or renovation services provider company or agency that delivers on its promises. From initial demolition to the final grout line, our Louisville, KY specialists ensure every detail is perfect. We balance high-end aesthetics with budget-friendly solutions, proving that luxury doesn't have to be overpriced. Trust the local leaders who prioritize your vision and provide the professional reliability your home or office deserves. Contact us today to start your transformation.",
    image: "/images/unnamed (5).jpg",
    alt: "Professional bathroom tile installation and remodeling services in Louisville, KY",
  },
  row2: {
    heading: "Our Serving Areas for Bathroom Remodeling Services",
    description:
      "If you are looking for the most reliable coverage for your home or business, D&K Tile Installation is proud to offer comprehensive bathroom remodeling services in Louisville, KY. Our team understands that finding a local expert who truly knows the architectural styles and plumbing standards of the Bluegrass State is essential for a successful renovation. From the historic charm of Old Louisville and the upscale aesthetics of the Highlands to the growing residential communities in East End and St. Matthews, we provide top-tier Louisville, KY bathroom remodeling services to every corner of the metro area.We don't just stop at the city center; our mobile units are fully equipped to bring no. 1 rated craftsmanship to surrounding neighborhoods, ensuring that high-quality, certified bathroom renovation services are never out of reach. Whether you are located in Jeffersontown, Fern Creek, or Pleasure Ridge Park, our commitment to being the premier Louisville, KY contractor remains the same. We prioritize punctuality and local reliability, making us the best option for homeowners and office managers alike who need a trusted and professional team nearby. No matter where you are on the map, D&K Tile Installation is ready to transform your space with the excellence and care that only a true local specialist can provide.",
    image: "/images/unnamed (8).jpg",
    alt: "Expert bathroom renovation and tile installation services in Kentucky",
  },
  row3: {
    heading:
      "Why Choose D&K Tile Installation for Your Buildings Bathroom Remodeling or Renovation Services in Louisville, KY?",
    description:
      "When it comes to property upgrades, the decision of who to hire impacts both your daily comfort and your long-term property value. Choosing D&K Tile Installation means partnering with a skilled and professional trusted bathroom remodeling or renovation services contractor in Louisville, KY that prioritizes precision over shortcuts. We understand that buildings—whether they are modern residential homes or high-traffic commercial offices—require a specialized approach to plumbing, waterproofing, and high-end aesthetic finishes.Our reputation as a leader in Louisville, KY is built on a foundation of transparency and elite craftsmanship. As your skilled and professional trusted bathroom remodeling or renovation services contractor, we utilize the highest-grade materials and industry-leading techniques to ensure your wet areas are beautiful and structurally sound for decades. From intricate custom tile patterns to full-scale layout reconfigurations, D&K Tile Installation provides a seamless, stress-free experience. We are not just another renovation crew; we are local specialists dedicated to elevating the standard of bathroom remodeling or renovation services in Louisville, KY. By choosing us, you are opting for a no. 1 rated service that respects your timeline, your budget, and your vision for a perfect washroom.",
    image: "/images/unnamed (10).jpg",
    alt: "D & K Tile bathroom remodeling team working on residential project in Louisville, KY",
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
