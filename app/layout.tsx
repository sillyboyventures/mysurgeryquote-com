import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Surgery Quote Software for Medical Practices | MySurgeryQuote",
    template: "%s | MySurgeryQuote",
  },
  description:
    "Surgery quote software for medical practices. Professional patient quotes in under 2 minutes with automatic fee calculations and branded PDFs. HIPAA compliant.",
  metadataBase: new URL("https://www.mysurgeryquote.com"),
  openGraph: {
    siteName: "MySurgeryQuote",
    type: "website",
    images: ["/og/home.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/home.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MySurgeryQuote",
  url: "https://www.mysurgeryquote.com",
  logo: "https://www.mysurgeryquote.com/brand/logo-on-white.png",
  description:
    "Quoting software for surgical practices and medical spas. Professional patient quotes in under 2 minutes with automatic fee calculations and branded PDFs. HIPAA compliant.",
  sameAs: [],
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "MySurgeryQuote",
  url: "https://www.mysurgeryquote.com",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://www.mysurgeryquote.com/help?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "MySurgeryQuote",
  url: "https://www.mysurgeryquote.com",
  description:
    "Surgery quote software for medical practices and medical spas. Build itemized patient quotes in under 2 minutes with surgeon-specific pricing, automatic facility and anesthesia fee calculations, and branded PDFs. HIPAA compliant.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: [
    { "@type": "Offer", price: "100", priceCurrency: "USD", name: "Solo (Surgical)" },
    { "@type": "Offer", price: "150", priceCurrency: "USD", name: "Practice (Surgical)" },
    { "@type": "Offer", price: "350", priceCurrency: "USD", name: "Multi-Location (Surgical)" },
    { "@type": "Offer", price: "150", priceCurrency: "USD", name: "Med Spa" },
    { "@type": "Offer", price: "300", priceCurrency: "USD", name: "Med Spa Multi-Location" },
  ],
};

// Google Analytics 4: MySurgeryQuote account, property 516320707, web
// stream 13130668153. Measurement IDs are public, so it lives in code.
// Loads on production builds only. Client-side route changes are counted by
// the stream's enhanced-measurement history-change setting (on), so no
// manual page_view is sent (it would double-count).
const GA_MEASUREMENT_ID = "G-LM5F06L9QX";
const LOAD_GA = process.env.VERCEL_ENV === "production";
const GTAG_INIT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} antialiased`}
    >
      <head>
        {LOAD_GA && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <script dangerouslySetInnerHTML={{ __html: GTAG_INIT }} />
          </>
        )}
      </head>
      <body className="font-inter flex min-h-screen flex-col bg-background text-text">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareApplicationSchema),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
