import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coinly-vercel.vercel.app"),
  title: {
    default: "Coinly — Send your coins without hassle",
    template: "%s · Coinly",
  },
  description:
    "Coinly makes borderless crypto payments simple. Send, receive and stack your coins in mere seconds, with insured custody and real-time market insights.",
  openGraph: {
    title: "Coinly — Send your coins without hassle",
    description: "Send, receive and stack your coins in mere seconds.",
    siteName: "Coinly",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0170e4",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geistMono.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        {/* General Sans — the Coinly brand typeface */}
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
