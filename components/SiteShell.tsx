import Script from 'next/script';
import localFont from 'next/font/local';
import '@/app/globals.css';
import { siteConfig } from '@/lib/site';
import { t, type Locale } from '@/lib/i18n/server';
import { JsonLd } from '@/components/JsonLd';
import { FloatingContact } from '@/components/FloatingContact';
import { CookieConsent } from '@/components/CookieConsent';
import { Analytics } from '@/components/Analytics';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { RevealObserver } from '@/components/Reveal';

// One self-hosted variable family (Outfit, OFL) for display and body. Loaded
// with next/font/local so the build never fetches Google Fonts.
const sans = localFont({
  variable: '--font-sans',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
  src: [{ path: '../app/fonts/outfit-variable.woff2', weight: '100 900', style: 'normal' }],
});

/** The document shared by the English and the French root layouts. */
export function SiteShell({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return (
    <html
      lang={lang === 'fr' ? 'fr-CA' : 'en-US'}
      className={sans.variable}
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- rendered by the two root layouts */}
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Kadmoon for AI assistants (llms.txt)" />
        {/* Google Consent Mode: deny all until the user accepts (see the
            cookie banner). Must run before GTM loads. */}
        {/* Marks that JS runs, so scroll-reveal content is only hidden then. */}
        {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
        <Script id="js-flag" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js');`}
        </Script>
        {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 500
});`}
        </Script>
        {siteConfig.gtmId && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${siteConfig.gtmId}');`}
          </Script>
        )}
      </head>
      <body className="min-h-screen bg-base font-sans text-white antialiased">
        {siteConfig.gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${siteConfig.gtmId}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="gtm"
            />
          </noscript>
        )}
        <JsonLd />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          {t('Skip to content')}
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
        <FloatingContact />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
