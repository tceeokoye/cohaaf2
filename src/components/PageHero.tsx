"use client";

import { useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import Image from "next/image";
import CountUp from "react-countup";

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
  stats?: Array<{
    value: number;
    label: string;
    prefix?: string;
    suffix?: string;
  }>;
}

export default function PageHero({
  images,
  badge,
  title,
  subtitle,
  stats,
}: PageHeroProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [showStats, setShowStats] = useState(false);

  const normalizedImages = (images || [])
    .map((img) => {
      if (!img) return "";
      if (typeof img === "string") return img;
      return img.src ?? "";
    })
    .filter(Boolean);

  // Auto-slide images every 4 seconds
  useEffect(() => {
    if (normalizedImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % normalizedImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [normalizedImages.length]);

  const { scrollY } = useScroll();
  const yTranslate = useTransform(scrollY, [0, 400], [0, -80]);
  const scaleTransform = useTransform(scrollY, [0, 400], [1, 1.05]);

  useEffect(() => {
    const timer = setTimeout(() => setShowStats(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-[80vh] flex flex-col justify-center overflow-hidden">
      {/* Background Images Carousel with Parallax */}
      {/* Background Images Carousel with Parallax */}
      <AnimatePresence mode="sync">
        {normalizedImages[currentImage] && (
          <motion.div
            key={currentImage}
            style={{ y: yTranslate, scale: scaleTransform }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={normalizedImages[currentImage]}
              alt="Hero background"
              fill
              className="object-cover w-full h-full"
              priority
              loading="eager"
            />
            {/* Darker overlay */}
            <div className="absolute inset-0 bg-black/60" />

            {/* Optional subtle gradient at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Content */}
      <div className="container-custom relative z-10 py-32 md:py-40 text-center flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-4 py-1.5 rounded-full bg-secondary/30 text-secondary text-sm font-medium mb-6 backdrop-blur-sm"
        >
          {badge}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl text-white/90 max-w-3xl drop-shadow-md"
        >
          {subtitle}
        </motion.p>

        {/* Stats */}
        {stats && showStats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center w-full max-w-4xl"
          >
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-2xl md:text-3xl font-bold text-secondary drop-shadow-sm">
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    separator=","
                    prefix={stat.prefix || ""}
                    suffix={stat.suffix || ""}
                  />
                </span>
                <span className="text-sm md:text-base text-white/90">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,64 C360,120 720,0 1080,64 C1260,96 1380,96 1440,80 L1440,120 L0,120 Z"
            fill="hsl(var(--background))"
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
    </section>
  );
}
