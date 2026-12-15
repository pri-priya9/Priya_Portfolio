import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { site } from "@/content/site";
import { ButtonEffects } from "@/components/motion/ButtonEffects";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: site.title,
    description: site.description,
    siteName: site.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFF5EA",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Runs before paint: returning visitors can go straight to the homepage. */
const introScript = `try{if(sessionStorage.getItem('py-intro'))document.documentElement.dataset.intro='skip'}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`#preloader,.image-skeleton{display:none!important}`}</style>
        </noscript>
      </head>
      {/* Browser extensions can add body attributes (for example cz-shortcut-listen) before hydration. */}
      <body suppressHydrationWarning><ButtonEffects />{children}</body>
    </html>
  );
}
