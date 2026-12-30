import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import StarField from "@/components/StarField";
import Effects from "@/components/Effects";
import FloatingShapes from "@/components/FloatingShapes";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "David Osadolor | Front-end Developer & Vibe Coder",
  description:
    "Portfolio of David Onyemechi Osadolor, a front-end developer and vibe coder student building clean, responsive web experiences.",
  icons: { icon: "/favicon.svg" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

const themeScript = `try{var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark')}catch(e){document.documentElement.setAttribute('data-theme','dark')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <StarField />
        <FloatingShapes />
        <Effects />
        <Navbar />
        <div className="relative z-10">
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
