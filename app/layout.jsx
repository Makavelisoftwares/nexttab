import "./globals.css"; // first: declares the cascade layer order
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "./_components/providers";
import { Header } from "./_components/header";
import { Footer } from "./_components/footer";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata = {
  title: "NextTab Solutions",
  description:
    "NextTab Solutions is a software engineering company delivering web, mobile, cloud, and enterprise solutions for startups, SMEs, commerce brands, and large-scale organisations. Based in Nairobi, serving clients worldwide.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`}>
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
