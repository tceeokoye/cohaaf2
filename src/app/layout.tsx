import type { Metadata } from "next";
import Script from "next/script";
import Providers from "./providers";
import "@/index.css";
import ClientRootWrapper from "./ClientRootWrapper";
import { AnimatePresence } from "framer-motion";
export const metadata: Metadata = {
  title: "COHAAF - Chizaram Ogazi Hope and Aid Foundation",
  description:
    "COHAAF is a Nigerian NGO dedicated to building orphanage homes, caring for orphaned children, widows, elderly, and developing rural communities across Africa.",
  metadataBase: new URL("https://cohaaf.org"),

  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "COHAAF - Hope and Aid for Africa",
    description:
      "Building hope, transforming lives across African communities.",
    images: ["/favicon-32x32.png"],
  },

  twitter: {
    card: "summary_large_image",
    images: ["/favicon-32x32.png"],
  },
};

export default function RootLayout({
  children, className
}: {
  children: React.ReactNode;
  className?: string }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.png" />
        <title> COHAAF Hope & Aid Foundation</title>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WLQZJGZX9B"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-WLQZJGZX9B', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </head>

      <body className="w-full ">
        <AnimatePresence mode="wait">
          <Providers>
            <ClientRootWrapper className={className}>{children}</ClientRootWrapper>
          </Providers>
        </AnimatePresence>
      </body>
    </html>
  );
}
