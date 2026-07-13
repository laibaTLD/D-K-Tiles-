import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/about-us',
          '/contact-us',
          '/reviews',
          '/services',
          '/service',
          '/service/bathroom-remodeling',
          '/service/bathroom-remodeling/service-areas/louisville-ky',
          '/service/floor-refinishing',
          '/service/floor-refinishing/service-areas/louisville-ky',
          '/service/floor-restoration',
          '/service/floor-restoration/service-areas/louisville-ky',
          '/service/home-remodeling',
          '/service/home-remodeling/service-areas/louisville-ky',
          '/serving-areas',
          '/sitemap.xml',
          '/robots.txt',
        ],
        disallow: [
          '/api/',
          '/_next/',
          '/admin/',
          '/private/',
          '/static/',
          '/*.json$',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: [
          '/',
          '/about-us',
          '/contact-us',
          '/reviews',
          '/services',
          '/service',
          '/service/bathroom-remodeling',
          '/service/bathroom-remodeling/service-areas/louisville-ky',
          '/service/floor-refinishing',
          '/service/floor-refinishing/service-areas/louisville-ky',
          '/service/floor-restoration',
          '/service/floor-restoration/service-areas/louisville-ky',
          '/service/home-remodeling',
          '/service/home-remodeling/service-areas/louisville-ky',
          '/serving-areas',
          '/sitemap.xml',
          '/robots.txt',
        ],
        disallow: [
          '/api/',
          '/_next/',
          '/admin/',
          '/private/',
        ],
      },
    ],
    sitemap: [
      'https://www.dktileinstallation.com/sitemap.xml',
    ],
  };
}
