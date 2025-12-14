"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.jpg";

/* =========================
   Navigation Links (IDs)
========================= */
const navLinks = [
  { id: "home", name: "Home", path: "/" },
  { id: "about", name: "About Us", path: "/about" },
  { id: "campaigns", name: "Campaigns", path: "/campaigns" },
  { id: "blog", name: "Blog", path: "/blog" },
  { id: "gallery", name: "Gallery", path: "/gallery" },
  { id: "contact", name: "Contact", path: "/contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname?.startsWith(path);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* ================= Logo ================= */}
          <Link href="/" className="flex items-center gap-3">
            <motion.img
              src={logo.src}
              alt="COHAAF Logo"
              className="h-14 w-auto"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-primary">COHAAF</span>
              <p className="text-xs text-muted-foreground -mt-1">
                Hope & Aid Foundation
              </p>
            </div>
          </Link>

          {/* ================= Desktop Navigation ================= */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.path}
                className={`relative text-sm font-medium transition-colors hover:text-primary ${
                  isActive(link.path)
                    ? "text-primary"
                    : "text-foreground/80"
                }`}
              >
                {link.name}

                {isActive(link.path) && (
                  <motion.span
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* ================= CTA Buttons ================= */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/admin">
              <Button variant="ghost" size="sm">
                Admin
              </Button>
            </Link>
            <Link href="/campaigns">
              <Button variant="nav-cta" size="default">
                Donate Now
              </Button>
            </Link>
          </div>

          {/* ================= Mobile Toggle ================= */}
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* ================= Mobile Menu ================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-card border-t border-border"
          >
            <div className="container-custom py-4 space-y-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2 text-base font-medium transition-colors ${
                      isActive(link.path)
                        ? "text-primary"
                        : "text-foreground/80"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              <div className="pt-4 flex flex-col gap-2">
                <Link href="/admin" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Admin Panel
                  </Button>
                </Link>
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <Button variant="nav-cta" className="w-full">
                    Donate Now
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
