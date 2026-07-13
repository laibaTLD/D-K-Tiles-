import { query } from "@/lib/db";
import { LandingPageData, Image } from "@/types/template";

export async function fetchLandingPageData(templateId: string, id: string): Promise<LandingPageData | null> {
  try {
    const rows = await query(`
      SELECT * FROM "LandingPage" 
      WHERE "templateId" = $1 AND id = $2
    `, [templateId, id]);
    
    if (rows.length === 0) return null;
    
    const result = rows[0] as LandingPageData;
    
    return result;
  } catch (error) {
    console.error('Error fetching landing page data:', error);
    return null;
  }
}

export async function fetchImages(landingPageId: string): Promise<Image[]> {
  const rows = await query(`
    SELECT * FROM "Image" 
    WHERE "landingPageId" = $1
    ORDER BY "createdAt" ASC
  `, [landingPageId]);
  
  return rows as Image[];
}

export async function fetchLandingPageWithImages(templateId: string, id: string): Promise<LandingPageData | null> {
  const landingPage = await fetchLandingPageData(templateId, id);
  if (!landingPage) return null;
  
  const images = await fetchImages(landingPage.id);
  return { ...landingPage, images };
}

// Optimized function for SSG build-time data fetching
export async function fetchLandingPageForSSG(templateId: string, id: string): Promise<LandingPageData | null> {
  try {
    // Single optimized query to fetch landing page with images
    const rows = await query(`
      SELECT 
        lp.*,
        COALESCE(
          json_agg(
            json_build_object(
              'id', img.id,
              'landingPageId', img."landingPageId",
              'title', img.title,
              'altText', img."altText",
              'imageUrl', img."imageUrl",
              'slotName', img."slotName",
              'category', img.category,
              'createdAt', img."createdAt"
            ) ORDER BY img."createdAt" ASC
          ) FILTER (WHERE img.id IS NOT NULL),
          '[]'::json
        ) as images
      FROM "LandingPage" lp
      LEFT JOIN "Image" img ON lp.id = img."landingPageId"
      WHERE lp."templateId" = $1 AND lp.id = $2
      GROUP BY lp.id
    `, [templateId, id]);
    
    if (rows.length === 0) {
      console.warn(`No landing page found for templateId: ${templateId}, id: ${id}`);
      return null;
    }
    
    const result = rows[0] as LandingPageData & { images: Image[] };
    
    return result;
  } catch (error) {
    console.error('Error fetching landing page data for SSG:', error);
    
    // Return fallback data if database is unavailable
    if (error instanceof Error && error.message.includes('connection')) {
      console.log('🔄 Using fallback data due to database connection issues');
      return getFallbackLandingPageData();
    }
    
    return null;
  }
}

// Fallback data for when database is unavailable
function getFallbackLandingPageData(): LandingPageData {
  return {
    id: 'fallback-id',
    templateId: 'template001',
    businessName: 'D & K Tile LLC',
    businessData: {
      email: 'contact@dktileinstallation.com',
      phone: '502-123-4567',
      address: {
        street: '123 Main St',
        city: 'Louisville',
        state: 'KY',
        zipCode: '40202'
      },
      coordinates: {
        latitude: 38.2527,
        longitude: -85.7585
      },
      serviceAreas: [
        { city: 'Louisville', region: 'KY', description: 'Serving Louisville and surrounding areas' }
      ],
      socialLinks: []
    },
    seoData: {
      title: 'Professional Tile Installation Services | D & K Tile LLC',
      description: 'Expert tile installation and remodeling services in Louisville, KY',
      keywords: ['tile installation', 'remodeling', 'louisville', 'ky'],
      isIndex: true,
      canonicalUrl: 'https://www.dktileinstallation.com'
    },
    themeData: {
      primaryColor: '#a95c48',
      secondaryColor: '#f4e4c1'
    },
    content: {
      hero: {
        title: 'Professional Tile Installation',
        subtitle: 'Expert Craftsmanship in Louisville, KY',
        description: 'Transform your space with our expert tile installation services.'
      },
      services: {
        title: 'Our Services',
        description: 'Professional tile installation and remodeling services',
        services: []
      },
      testimonials: {
        title: 'Customer Testimonials',
        description: 'What our clients say about our work',
        testimonials: []
      },
      faq: {
        title: 'Frequently Asked Questions',
        description: 'Common questions about our services',
        questions: []
      }
    },
    companyDetails: {
      heading: 'About D & K Tile LLC',
      description: 'Professional tile installation company serving Louisville, KY',
      sections: []
    },
    images: [],
    status: 'published',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

// Function to get all available landing pages for static generation
export async function getAllLandingPageIds(): Promise<Array<{ templateId: string; id: string }>> {
  try {
    const rows = await query<{ templateId: string; id: string }>(`
      SELECT "templateId", id 
      FROM "LandingPage" 
      WHERE status = 'published'
      ORDER BY "updatedAt" DESC
    `);
    
    return rows.map((row) => ({
      templateId: row.templateId,
      id: row.id,
    }));
  } catch (error) {
    console.error('Error fetching landing page IDs:', error);
    return [];
  }
}

export async function debugDatabaseContent() {
  try {
    console.log('🔍 Checking database connection...');
    
    // Test basic connection
    const testQuery = await query<{ current_time: string }>('SELECT NOW() as current_time');
    console.log('✅ Database connected successfully at:', testQuery[0]?.current_time);
    
    // Check if LandingPage table exists
    const tableCheck = await query<{ table_name: string }>(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' AND table_name = 'LandingPage'
    `);
    
    if (tableCheck.length === 0) {
      console.log('❌ LandingPage table does not exist');
      return;
    }
    
    console.log('✅ LandingPage table exists');
    
    // Check all landing pages
    const allPages = await query<{ id: string; templateId: string; businessName: string }>('SELECT id, "templateId", "businessName" FROM "LandingPage"');
    console.log(`📊 Found ${allPages.length} landing pages in database:`);
    
    allPages.forEach((page) => {
      console.log(`  - ID: ${page.id}, Template: ${page.templateId}, Business: ${page.businessName}`);
    });
    
    // Check for specific template
    const specificPage = await query<{ businessName: string }>(`
      SELECT * FROM "LandingPage" 
      WHERE "templateId" = $1 AND id = $2
    `, ['premium-corporate-template', 'c0f6f1c7-82d2-4410-92ab-26d6071d5c3c']);
    
    if (specificPage.length > 0) {
      console.log('✅ Found the requested landing page:', specificPage[0].businessName);
    } else {
      console.log('❌ Could not find landing page with templateId: premium-corporate-template and id: c0f6f1c7-82d2-4410-92ab-26d6071d5c3c');
    }
    
  } catch (error) {
    console.error('❌ Database debug failed:', error);
  }
}
