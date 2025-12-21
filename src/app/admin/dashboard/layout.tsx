"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Megaphone,
  FileText,
  Image,
  BarChart3,
  LogOut,
  Menu,
  X,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/animations/PageTransition";
import logo from "@/assets/logo.jpg";

const sidebarLinks = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Campaigns", path: "/admin/dashboard/campaigns", icon: Megaphone },
  { name: "Blog Posts", path: "/admin/dashboard/blog", icon: FileText },
  { name: "Gallery", path: "/admin/dashboard/gallery", icon: Image },
  { name: "Analytics", path: "/admin/dashboard/analytics", icon: BarChart3 },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname?.startsWith(path);
  };

  // Hide layout for login page
  if (pathname?.includes("login")) return <>{children}</>;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-muted/30">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64  border-r border-border">
        <div className="h-20 flex items-center px-6 border-b border-border">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <img src={logo.src} alt="COHAAF" className="h-10" />
            <div>
              <p className="font-bold">COHAAF</p>
              <p className="text-xs text-muted-foreground">Admin Panel</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <link.icon size={20} />
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border space-y-2">
          <Link href="/">
            <Button variant="outline" className="w-full justify-start">
              <Heart size={18} />
              View Website
            </Button>
          </Link>
          <Button variant="ghost" className="w-full justify-start">
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-card border-b border-border justify-between flex items-center px-6 flex-shrink-0">
          <button
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="lg:hidden p-2"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="h-20 md:hidden flex items-center px-6 border-b border-border">
            <Link href="/admin/dashboard" className="flex items-center gap-3">
              <img src={logo.src} alt="COHAAF" className="h-10" />
              <div>
                <p className="font-bold">COHAAF</p>
                <p className="text-xs text-muted-foreground">Admin Panel</p>
              </div>
            </Link>
          </div>
        </header>

        {/* Animated Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <PageTransition key={pathname}>{children}</PageTransition>
          </AnimatePresence>
        </main>
      </div>
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
              className="fixed top-0 right-0 z-50 h-full w-72 bg-card border-l border-border lg:hidden"
            >
              <div className="h-20 flex items-center px-6 border-b border-border">
                <img src={logo.src} alt="COHAAF" className="h-10" />
              </div>

              <nav className="p-4 space-y-2">
                {sidebarLinks.map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      isActive(link.path)
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <link.icon size={20} />
                    {link.name}
                  </Link>
                ))}
              </nav>

              <div className="p-4 border-t border-border space-y-2">
                <Link href="/">
                  <Button variant="outline" className="w-full justify-start">
                    <Heart size={18} />
                    View Website
                  </Button>
                </Link>

                <Button variant="ghost" className="w-full justify-start">
                  <LogOut size={18} />
                  Logout
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
