import type { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/','/abouts-us','contact-us','privacy-policy','technology','terms-&-conditions', 'products/product-palm','products/synthetic-bamboo'],
      disallow: '/private/',
    },
    sitemap: `${process.env.NEXT_PUBLIC_MAIN_DOMAIN}/sitemap.xml`,
  }
}