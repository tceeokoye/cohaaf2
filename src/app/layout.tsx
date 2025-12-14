import type { Metadata } from "next";
import Providers from "./providers";
import "@/index.css";
import ClientRootWrapper from "./ClientRootWrapper";

export const metadata: Metadata = {
  title: "COHAAF - Chizaram Ogazi Hope and Aid Foundation",
  description:
    "COHAAF is a Nigerian NGO dedicated to building orphanage homes, caring for orphaned children, widows, elderly, and developing rural communities across Africa.",
  metadataBase: new URL("https://cohaaf.org"),

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  openGraph: {
    title: "COHAAF - Hope and Aid for Africa",
    description: "Building hope, transforming lives across African communities.",
    images: ["/favicon.png"],
  },

  twitter: {
    card: "summary_large_image",
    images: ["/favicon.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <ClientRootWrapper>{children}</ClientRootWrapper>
        </Providers>
      </body>
    </html>
  );
}
