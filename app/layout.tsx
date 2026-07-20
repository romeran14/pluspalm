import type { Metadata, Viewport } from "next";
import localFont from 'next/font/local'
import AppLayoutClient from "./AppLayoutClient";
import { headers } from 'next/headers'
import "./globals.css";


const aeonik = localFont({
  preload: false,
  src: [
    {
      path: '../public/fonts/aeonik_light.ttf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/aeonik_regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/aeonik_medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/aeonik_bold.ttf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../public/fonts/aeonik_black.ttf',
      weight: '900',
      style: 'normal',
    },
  ],
});

export async function generateViewport(): Promise<Viewport> {

  const headersList = await headers()
  const userAgent = headersList.get('user-agent')
  const isiPhone = /iphone/i.test(userAgent ?? '')

  return isiPhone
    ? {
      width: 'device-width',
      initialScale: 1,
      maximumScale: 1, // disables auto-zoom on ios safari
    }
    : {}
}
export const metadata: Metadata = {
  title: "Pluspalm",
  description: "The most realistic synthetic roofing, blending seamlessly with nature.",
  openGraph: {
    images: ['/images/expalm-logo.svg'],
  },
  keywords: [
    "synthetic thatch",
    "synthetic palm roofing",
    "synthetic roofing",
    "commercial synthetic thatch",
    "decorative roofing",
    "beach style roofing",
    "tropical roofing materials",
  ]
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {



  return (
    <html lang="en" translate="no" className={aeonik.className}>
      <body>
        <AppLayoutClient>
          {children}
        </AppLayoutClient>
      </body>
    </html>
  );
}
