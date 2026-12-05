import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shams Law Chamber | Barristers & Advocates — Karachi, Hyderabad, Sukkur",
    template: "%s | Shams Law Chamber",
  },
  description:
    "Shams Law Chamber is a full-service law firm established in 2002 and registered with the Sindh Bar Council (No. 663/BC), with offices in Karachi, Hyderabad and Sukkur. Litigation, corporate advisory, dispute resolution and regulatory compliance across 16 areas of law, including NCCIA cyber crime matters.",
  keywords: [
    "Shams Law Chamber",
    "Lawyer in Karachi",
    "Law Firm in Karachi",
    "Best Law Firm in Karachi",
    "Best Lawyers in Karachi",
    "Law Firm Sindh",
    "Advocate High Court Sindh",
    "Corporate Lawyer Pakistan",
    "Criminal Lawyer Karachi",
    "Family Lawyer Karachi",
    "NCCIA Lawyer",
    "NCCIA Lawyer Karachi",
    "NCCIA Cases",
    "Cyber Crime Lawyer Karachi",
    "Cyber Crime Lawyer Pakistan",
    "PECA Lawyer",
    "Jahangir Shams",
    "Fayazuddin Rajper",
  ],
  // icon.png / apple-icon.png / opengraph-image.png / twitter-image.png in
  // src/app are picked up automatically by Next's file conventions.
  applicationName: "Shams Law Chamber",
  authors: [{ name: "Shams Law Chamber" }],
  creator: "Shams Law Chamber",
  publisher: "Shams Law Chamber",
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://shamslawchamber.com",
    siteName: "Shams Law Chamber",
    title: "Shams Law Chamber | Barristers & Advocates",
    description:
      "A full-service law firm established in 2002 and registered with the Sindh Bar Council (No. 663/BC), with offices in Karachi, Hyderabad and Sukkur.",
    images: [
      {
        url: "https://shamslawchamber.com/images/team/shamsuddin-rajper.jpg",
        width: 1696,
        height: 1472,
        alt: "Shamsuddin Rajper, Founder of Shams Law Chamber",
      },
      {
        url: "https://shamslawchamber.com/images/nccia-investigation.jpg",
        width: 1125,
        height: 750,
        alt: "Cyber crime and NCCIA case investigation, Shams Law Chamber Karachi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shams Law Chamber | Barristers & Advocates",
    description:
      "Litigation, corporate advisory, dispute resolution and regulatory compliance across Sindh since 2002.",
    images: ["https://shamslawchamber.com/images/team/shamsuddin-rajper.jpg"],
  },
  robots: { index: true, follow: true },
};

const firmSchema = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  "@id": "https://shamslawchamber.com/#firm",
  name: "Shams Law Chamber",
  url: "https://shamslawchamber.com",
  logo: "https://shamslawchamber.com/icon.png",
  image: "https://shamslawchamber.com/images/team/shamsuddin-rajper.jpg",
  description:
    "Full-service law firm in Karachi established in 2002, registered with the Sindh Bar Council (No. 663/BC). Litigation, corporate advisory and NCCIA cyber crime matters across Sindh.",
  foundingDate: "2002",
  telephone: "+92 310 3381280",
  email: "AdvJahangirshams@gmail.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mezzanine Floor, Building No. 28-C, Old Sunset Boulevard, DHA Phase II",
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK",
  },
  founder: {
    "@type": "Person",
    name: "Shamsuddin Rajper",
    jobTitle: "Founder",
    image: "https://shamslawchamber.com/images/team/shamsuddin-rajper.jpg",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+92 310 3381280",
    contactType: "customer service",
    areaServed: "PK",
    availableLanguage: ["en", "ur"],
    url: "https://wa.me/923103381280",
  },
  areaServed: ["Karachi", "Hyderabad", "Sukkur", "Sindh", "Pakistan"],
  knowsAbout: [
    "NCCIA Cases",
    "Cyber Crime Law",
    "PECA",
    "Criminal Law",
    "Corporate Law",
    "Family Law",
    "Property Law",
    "Constitutional Law",
    "Banking and Finance Law",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(firmSchema) }}
        />
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
