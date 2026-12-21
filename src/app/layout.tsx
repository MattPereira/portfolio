import type { Metadata } from "next";
import "./globals.css";
import { dmSans, jetbrainsMono, resumePrintFont } from "./fonts";
import { owner, siteMetadata, siteUrl } from "@/content/site";
import { AgentStrip } from "@/components/agent-view/agent-strip";
import { AgentViewSwap } from "@/components/agent-view/agent-view";
import { AgentViewProvider } from "@/components/agent-view/agent-view-provider";
import { AskYourAgent } from "@/components/agent-view/ask-your-agent";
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
  icons: { icon: [...siteMetadata.favicons] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${jetbrainsMono.variable} ${resumePrintFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="mx-auto flex w-full max-w-[1456px] flex-1 flex-col px-2 print:max-w-none print:px-0">
            <div className="flex flex-1 flex-col border-x bg-background print:border-0">
              <AgentViewProvider>
                <AgentStrip />
                <SiteHeader />
                <main className="flex-1">
                  <AgentViewSwap>{children}</AgentViewSwap>
                </main>
                <AskYourAgent />
                <SiteFooter />
              </AgentViewProvider>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
