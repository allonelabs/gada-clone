import type { Metadata } from "next";
import localFont from "next/font/local";

const siteFont = localFont({
  src: "../public/fonts/font-0.woff",
  variable: "--font-site",
  weight: "500",
  display: "swap",
});
import "./styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raising the game for clean sport | World Anti Doping Agency",
  description: "WADA’s primary role is to develop, harmonize and coordinate anti-doping rules and policies across all sports and countries. Our key activities include scientific and social science research; education; intelligence &amp; investigations; development of anti-doping capacity; and monitoring of compliance with the World Anti-Doping Program.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${siteFont.variable} lenis lenis-smooth`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('site-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
