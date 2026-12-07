import type { Metadata } from "next";
import { profileTitle, profileDescription, profileKeywords, siteUrl } from "@/lib/seo";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header"; // Import Header
import Footer from "@/components/Footer"; // Import Footer

// Inter (latin subset, variable) is committed under ./fonts with its OFL
// licence, so the build never has to reach Google Fonts.
const inter = localFont({
  // Declare only regular and bold, both served by the one variable file:
  // medium (500) then renders as 400 and semibold (600) as 700.
  src: [
    { path: "./fonts/inter-latin-variable.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-variable.woff2", weight: "700", style: "normal" },
  ],
  display: "swap", // Ensure text remains visible during font load
  // Google's "latin" range, so other characters keep using the fallback font.
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Update metadata
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: profileTitle,
  description: profileDescription,
  keywords: profileKeywords,
  authors: [{ name: "Abhilash George", url: siteUrl }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} flex min-h-screen flex-col antialiased`} // Apply Inter font class
      >
        <Header /> {/* Add Header */}
        <div className="flex-grow">
          {" "}
          {/* Main content area */}
          {children}
        </div>
        <Footer /> {/* Add Footer */}
      </body>
    </html>
  );
}
