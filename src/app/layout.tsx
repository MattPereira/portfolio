import type { Metadata } from "next";
import "./globals.css";
import { cubano, didactGothic, dmSans, jetbrainsMono } from "./fonts";
import { owner, siteMetadata, siteUrl } from "@/content/site";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteMetadata.title,
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.socialTitle,
    description: siteMetadata.description,
    url: siteUrl,
    siteName: owner.name,
    images: [siteMetadata.socialImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.socialTitle,
    description: siteMetadata.description,
    images: [siteMetadata.socialImage],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", sizes: "256x256", type: "image/png" },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${didactGothic.variable} ${cubano.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
