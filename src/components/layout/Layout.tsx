"use client";

import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
  hideFooter?: boolean;
  className?: string;
}

export const Layout = ({ children, className, hideFooter = false }: LayoutProps) => {
  return (
    <div className={`min-h-screen flex flex-col w-full ${className || ""}`}>
      <Navbar />
      <main className="flex-1 pt-20">{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
};
