import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soji Jacob | Product Specialist, IoT and AI",
  description: "Soji Jacob is a product specialist working across product ownership, IoT asset performance monitoring and AI workflow automation.",
  metadataBase: new URL("https://soji.in"),
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  openGraph: {
    title: "Soji Jacob | Product specialist, IoT and AI",
    description: "Explore the journey, the work and the outcomes behind product and technology delivery.",
    url: "https://soji.in",
    siteName: "Soji Jacob",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
