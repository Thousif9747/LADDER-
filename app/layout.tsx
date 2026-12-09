import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./styles.css";
import { Header, Footer, FloatingContact } from "@/components/Shell";
import { Analytics } from "@/components/Analytics";
import { LanguageProvider } from "@/components/Language";
import { LogoReveal } from "@/components/LogoReveal";
import { absolute, indexable } from "@/lib/seo";

export const metadata: Metadata = {
  title: { default: "DB Ladders", template: "%s | DB Ladders" },
  metadataBase: absolute("/") ? new URL(absolute("/")!) : undefined,
  icons: { icon: "/dbd-logo.png" },
  robots: { index: indexable, follow: indexable },
  verification: { google: process.env.NEXT_PUBLIC_SEARCH_CONSOLE_VERIFICATION },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en-IN"><body>
    <a className="skip" href="#main-content">Skip to content</a>
    <LogoReveal />
    <LanguageProvider>
      <Header /><main id="main-content">{children}</main><Footer /><FloatingContact /><Analytics />
    </LanguageProvider>
  </body></html>;
}
