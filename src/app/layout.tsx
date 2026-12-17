import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Footer } from "@/components/Footer";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Right Care Solutions | Website & Software Development in [City]",
  description:
    "Right Care Solutions builds affordable websites, custom software, and digital solutions for businesses. Fixed pricing, full ownership, and dedicated support. Get a free quote.",
  openGraph: {
    title: "Right Care Solutions | Website & Software Development in [City]",
    description:
      "Right Care Solutions builds affordable websites, custom software, and digital solutions for businesses. Fixed pricing, full ownership, and dedicated support. Get a free quote.",
    type: "website",
    locale: "en_IN",
    siteName: "Right Care Solutions",
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💙</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white text-[#14080E] dark:bg-[#14080E] dark:text-[#F6DCE4] font-sans overflow-x-hidden">
        {children}
        <Footer />
      </body>
    </html>
  );
}
