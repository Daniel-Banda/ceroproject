import type { Metadata } from "next";
import { Montserrat, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import { HomeLoadProvider } from "@/components/HomeLoadContext";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "CERO Project — Marketing Creativo & Producción",
  description: "Las grandes ideas nacen de CERO.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${jakarta.variable} ${caveat.variable}`}
    >
      <body className="bg-[#080808] text-[#F4F3EF] antialiased selection:bg-[#FFD400] selection:text-[#080808] flex flex-col min-h-screen font-sans">
        <HomeLoadProvider>
          <Preloader />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </HomeLoadProvider>
      </body>
    </html>
  );
}