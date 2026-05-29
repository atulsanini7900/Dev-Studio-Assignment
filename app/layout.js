import { Outfit, Inter } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import BootstrapClient from "@/components/BootstrapClient";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "AAVORide – Outstation Taxi & Car Rental in India",
  description: "AAVORide is your smart, reliable, and affordable outstation taxi and car rental platform across India. Book one-way cabs, round trips, local rentals, airport transfers, wedding cars, tempo travellers, and corporate travel — all in one app. Choose verified drivers and connect directly.",
  keywords: "car rental, outstation cab, taxi booking, verified driver cab, outstation car rental, AAVORide, one way taxi, round trip cab, tempo traveller booking, wedding cars hire",
  metadataBase: new URL("https://aavoride.in"),
  openGraph: {
    title: "AAVORide – Outstation Taxi & Car Rental",
    description: "Book outstation taxis, local rentals, wedding cars and airport transfers across India. Choose verified drivers directly with full transparent pricing.",
    url: "https://aavoride.in",
    siteName: "AAVORide",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        {/* Google Fonts Preconnect and Inter CDN */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Sora:wght@400;600;700&display=swap" rel="stylesheet" />
        {/* Bootstrap Icons CDN */}
        <link 
          rel="stylesheet" 
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" 
        />
      </head>
      <body>
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}
