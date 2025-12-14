"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import logo from "@/assets/logo.jpg";

/* =========================
   Footer Links (with IDs)
========================= */
const footerLinks = {
  quickLinks: [
    { id: "home", name: "Home", path: "/" },
    { id: "about", name: "About Us", path: "/about" },
    { id: "campaigns", name: "Campaigns", path: "/campaigns" },
    { id: "blog", name: "Blog", path: "/blog" },
  ],
  support: [
    { id: "donate", name: "Donate", path: "/contact" },
    { id: "volunteer", name: "Volunteer", path: "/contact" },
    { id: "gallery", name: "Gallery", path: "/gallery" },
    { id: "contact", name: "Contact Us", path: "/contact" },
  ],
};

/* =========================
   Social Links
========================= */
const socialLinks = [
  { id: "facebook", icon: Facebook, href: "#", label: "Facebook" },
  { id: "twitter", icon: Twitter, href: "#", label: "Twitter" },
  { id: "instagram", icon: Instagram, href: "#", label: "Instagram" },
  { id: "youtube", icon: Youtube, href: "#", label: "Youtube" },
];

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* ================= Brand ================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <img
                src={logo.src}
                alt="COHAAF Logo"
                className="h-12 w-auto rounded-lg bg-primary-foreground p-1"
              />
              <div>
                <span className="text-xl font-bold">COHAAF</span>
                <p className="text-xs text-primary-foreground/70">
                  Hope & Aid Foundation
                </p>
              </div>
            </div>

            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
              Chizaram Ogazi Hope and Aid Foundation is dedicated to building homes
              for orphans and elderly, supporting widows, and developing rural
              communities across Nigeria and Africa.
            </p>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.id}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* ================= Quick Links ================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.path}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ================= Support ================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-6">Get Involved</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.path}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ================= Contact ================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={18} className="mt-0.5 text-secondary" />
                <span className="text-primary-foreground/80">
                  No.3B, Ogboroma Street, Woji, Port-Harcourt, Rivers State, Nigeria
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone size={18} className="text-secondary" />
                <span className="text-primary-foreground/80">
                  +234 XXX XXX XXXX
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail size={18} className="text-secondary" />
                <span className="text-primary-foreground/80">
                  info@cohaaf.org
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* ================= Bottom Bar ================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} COHAAF. All rights reserved. Registration
            No: 175293
          </p>
          <p className="text-primary-foreground/60 text-sm">
            Certified by Corporate Affairs Commission, Nigeria
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
