import type { Metadata, Viewport } from "next";
import localFont from 'next/font/local'
import Script from 'next/script'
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
  //const userAgent = headers().get('user-agent')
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
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N4RLML3C"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <AppLayoutClient>
          {children}
        </AppLayoutClient>
      </body>
      {/* Google Tag Manager */}
      <Script
        id="gtm-script"
        strategy="afterInteractive"
      >{`
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-N4RLML3C');
      `}</Script>
      {/* End Google Tag Manager */}
    </html>
  );
}
