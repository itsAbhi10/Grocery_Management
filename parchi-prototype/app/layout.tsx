import type { Metadata, Viewport } from "next";
import { Baloo_2, Noto_Sans } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { DemoBar } from "@/components/demo-bar";
import { HtmlLangSync } from "@/components/html-lang-sync";
import { MobileViewShell } from "@/components/mobile-view-shell";
import { BRAND } from "@/lib/brand";
import "./globals.css";

const baloo2 = Baloo_2({
  variable: "--font-baloo-2",
  subsets: ["latin", "devanagari"],
  weight: ["500", "600", "700", "800"],
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description:
    "Nitya everyday grocery shopping — fresh fruits, vegetables, daily staples, and local kirana delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${baloo2.variable} ${notoSans.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-dvh flex flex-col overflow-x-hidden bg-[#F1EEEA] text-[#31310F]"
      >
        <HtmlLangSync />
        <DemoBar />
        <MobileViewShell>{children}</MobileViewShell>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
