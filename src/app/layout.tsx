import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Montserrat } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  preload: false,
});

const description =
  "We help enterprises unlock the value of AI. Makers of AgentVan, qAgent Platform and No-Merger.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "TensAI: Unlock the value of AI", template: "%s | TensAI" },
  description,
  openGraph: { siteName: "TensAI", type: "website", description },
  twitter: { card: "summary_large_image" },
};

/* Runs before first paint: picks the theme and enables scroll reveals. */
const bootScript = `(function(){var d=document.documentElement,m=matchMedia("(prefers-color-scheme:dark)"),s=function(){try{var t=localStorage.getItem("theme");return t==="dark"||t==="light"?t:null}catch(e){return null}},a=function(){d.dataset.theme=s()||(m.matches?"dark":"light")};d.dataset.js="";a();m.addEventListener("change",a)})()`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="btn btn-solid fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
