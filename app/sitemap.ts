import type { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `{${process.env.NEXT_PUBLIC_MAIN_DOMAIN}}`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${process.env.NEXT_PUBLIC_MAIN_DOMAIN}/about-us`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${process.env.NEXT_PUBLIC_MAIN_DOMAIN}/contact-us`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.9,
    },
        {
      url: `${process.env.NEXT_PUBLIC_MAIN_DOMAIN}/technology`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.9,
    },
        {
      url: `${process.env.NEXT_PUBLIC_MAIN_DOMAIN}/products/product-palm`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.9,
    },
    {
      url: `${process.env.NEXT_PUBLIC_MAIN_DOMAIN}/products/products/synthetic-bamboo`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.9,
    },
    {
      url: `${process.env.NEXT_PUBLIC_MAIN_DOMAIN}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${process.env.NEXT_PUBLIC_MAIN_DOMAIN}/terms-&-conditions`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
  ]
}