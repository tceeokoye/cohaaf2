"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface ImportedImage {
  src: string;
  height?: number;
  width?: number;
  blurDataURL?: string;
}

interface PageHeroProps {
  images: Array<string | ImportedImage | undefined>;
  badge: string;
  title: string;
  subtitle: string;
}

export default function PageHero({ images, badge, title, subtitle }: PageHeroProps) {
  const [currentImage, setCurrentImage] = useState(0);

  // Normalize images: convert imported images to string URLs
  const normalizedImages = (images || [])
    .map((img) => {
      if (!img) return "";
      if (typeof img === "string") return img;
      return img.src ?? "";
    })
    .filter(Boolean); // remove empty strings

  useEffect(() => {
    if (normalizedImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % normalizedImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [normalizedImages.length]);

  return (
    <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Images with Animation */}
      <AnimatePresence mode="sync">
        {normalizedImages[currentImage] && (
          <motion.div
            key={currentImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={normalizedImages[currentImage]}
              alt="Hero background"
              fill
              className="object-cover w-full h-full"
              priority
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-primary/30 to-transparent" />

      {/* Decorative Animated Elements */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 rounded-full bg-secondary/20 blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-accent/20 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, 40, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-secondary/40"
          style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
        />
      ))}

      {/* Content */}
      <div className="container-custom relative z-10 py-32 md:py-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-6 backdrop-blur-sm"
          >
            {badge}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-primary-foreground/80"
          >
            {subtitle}
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto" preserveAspectRatio="none">
          <motion.path
            d="M0,64 C360,120 720,0 1080,64 C1260,96 1380,96 1440,80 L1440,120 L0,120 Z"
            fill="hsl(var(--background))"
            initial={{ d: "M0,64 C360,120 720,0 1080,64 C1260,96 1380,96 1440,80 L1440,120 L0,120 Z" }}
            animate={{
              d: [
                "M0,64 C360,120 720,0 1080,64 C1260,96 1380,96 1440,80 L1440,120 L0,120 Z",
                "M0,80 C360,40 720,100 1080,48 C1260,72 1380,72 1440,64 L1440,120 L0,120 Z",
                "M0,64 C360,120 720,0 1080,64 C1260,96 1380,96 1440,80 L1440,120 L0,120 Z",
              ],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </div>

      {/* Image Indicators */}
      {normalizedImages.length > 1 && (
        <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
          {normalizedImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImage ? "bg-secondary w-6" : "bg-primary-foreground/50 hover:bg-primary-foreground/70"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
