import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "KTM Performance Showroom | Digital Concept Experience",
  description:
    "An immersive interactive 3D concept showroom for the next-generation KTM supercar. Explore aerodynamic engineering, twin-turbo performance, bespoke configurator, and test drive experiences.",
  keywords: [
    "KTM",
    "KTM Supercar",
    "KTM Concept",
    "Digital Showroom",
    "Hypercar",
    "Automotive 3D",
    "Performance Engineering",
  ],
  authors: [{ name: "KTM Concept Experience" }],
  openGraph: {
    title: "KTM Performance Showroom | Digital Concept Experience",
    description: "Explore the next-generation KTM supercar concept in an interactive 3D digital showroom.",
    images: ["/images/exterior/hero-front.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark bg-ktm-black text-ktm-white">
      <body className="bg-ktm-black text-ktm-white antialiased selection:bg-ktm-orange selection:text-black min-h-screen">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
