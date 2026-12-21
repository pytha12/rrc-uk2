import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import { CmsProvider } from "@/context/CmsContext";
import { StoreProvider } from "@/context/StoreContext";
import { readCmsDb } from "@/lib/cms-store";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dr. Beulah & The Remnant Resource Centre UK (RRC UK)",
    template: "%s | Dr. Beulah & RRC UK",
  },
  description:
    "Transforming lives through action. The official digital hub uniting Dr. Beulah's ministry, Ministry All Christian Church, The Remnant Resource Centre UK youth hub, and online bookstore.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const db = readCmsDb();

  return (
    <html lang="en-GB" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body
        suppressHydrationWarning
        className="flex min-h-dvh flex-col bg-alabaster font-sans text-ink antialiased"
      >
        <CmsProvider
          initialValue={{
            cms: db.cms,
            books: db.books,
            events: db.events,
          }}
        >
          <StoreProvider>
            <SiteShell>{children}</SiteShell>
          </StoreProvider>
        </CmsProvider>
      </body>
    </html>
  );
}
