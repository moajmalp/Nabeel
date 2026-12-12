import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SITE, ME } from "./site";
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display", axes: ["opsz","wdth"] });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--f-body" });
const title = "Muhammed Nabeel | Document Controller & PRO in Abu Dhabi";
const description = "Document Controller & PRO in Abu Dhabi. Visa processing, Emirates ID and labor card renewals, trade licenses, and secure document control through MOHRE, GDRFA, ICA, Tasheel and Amer.";
export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: "%s | Muhammed Nabeel" },
  description,
  keywords: ["Document Controller Abu Dhabi","PRO Abu Dhabi","PRO services UAE","visa processing UAE","MOHRE","GDRFA","Tasheel","Amer","trade license renewal","Emirates ID renewal","labor card","Muhammed Nabeel"],
  authors: [{ name: ME.name }], alternates: { canonical: "/" },
  openGraph: { title, description, url: SITE, siteName: ME.name, locale: "en_AE", type: "profile" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};
export const viewport = { themeColor: "#eef1f4" };
const ld = {
  "@context": "https://schema.org", "@type": "Person", name: ME.name, jobTitle: ME.role, url: SITE,
  email: `mailto:${ME.email}`, telephone: ME.phone, nationality: "Indian",
  address: { "@type": "PostalAddress", addressLocality: "Abu Dhabi", addressCountry: "AE" },
  worksFor: { "@type": "Organization", name: "Special Typing HR Consulting Group" },
  alumniOf: [{ "@type": "CollegeOrUniversity", name: "University of Calicut" }],
  knowsLanguage: ["Arabic","English","Hindi","Malayalam"],
  knowsAbout: ["Document control","PRO services","UAE immigration procedures","UAE labor law","Trade license renewal","Regulatory compliance"],
};
export default function RootLayout({ children }) {
  return (<html lang="en" className={`${display.variable} ${body.variable}`}><body>
    {children}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
  </body></html>);
}
