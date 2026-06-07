import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "next-themes";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NODE_ENV === "production"
      ? "https://your-domain-here.com" // IMPORTANT: Update this to your live Vercel URL once deployed
      : "http://localhost:3000",
  ),
  title: "Hardik Rajput | System Architect & Web3 Developer",
  description:
    "Engineering the foundation of the decentralized web. Specializing in high-performance Next.js architectures, scalable NestJS backends, and gas-optimized Solidity smart contracts.",
  keywords: [
    "Hardik Rajput",
    "System Architect",
    "Web3 Developer",
    "Next.js",
    "Solidity",
    "NestJS",
    "Full-Stack Engineer",
    "India",
  ],
  openGraph: {
    title: "Hardik Rajput | System Architect",
    description:
      "View my deployment timeline, architectural case studies, and Web3 projects.",
    url: "/",
    siteName: "Hardik Rajput Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hardik Rajput - System Architect",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hardik Rajput | System Architect",
    description: "Engineering the foundation of the decentralized web.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className={`${inter.className} bg-background text-foreground antialiased selection:bg-accent selection:text-background transition-colors duration-500`}
      >
        {/* We wrap the entire app in the ThemeProvider so Dark/Light mode flows down to the 3D Canvas */}
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
