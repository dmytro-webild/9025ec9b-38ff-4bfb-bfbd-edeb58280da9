import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Maharashtra Bakery & Cake Shop | Pune\'s Most Loved Artisanal Bakery',
  description: 'Pune\'s favorite neighborhood bakery in Rahatani and Wakad. Specializing in fresh daily bakes, artisanal breads, and custom-designed celebration cakes. Order today!',
  openGraph: {
    "title": "Maharashtra Bakery & Cake Shop",
    "description": "Fresh, artisanal, and delicious. Pune's go-to bakery for daily snacks and custom celebration cakes.",
    "siteName": "Maharashtra Bakery & Cake Shop"
  },
};

const openSans = Open_Sans({ variable: "--font-open-sans", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
