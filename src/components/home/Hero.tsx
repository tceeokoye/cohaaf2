"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Users, Home, Package } from "lucide-react";
import outreach1 from "@/assets/outreach-1.jpg";
import community2 from "@/assets/community-2.jpg";
import teamPhoto1 from "@/assets/team-photo-1.jpg";
import community5 from "@/assets/community-5.jpg";

const heroSlides = [
  {
    image: outreach1,
    title: "Food Aid for Communities",
    subtitle: "Distributing essential supplies to families in need across Nigeria",
    icon: Package,
  },
  {
    image: community2,
    title: "Caring for Our Elders",
    subtitle: "Providing dignity and support to the elderly in our communities",
    icon: Users,
  },
  {
    image: teamPhoto1,
    title: "Dedicated Volunteers",
    subtitle: "Our team working tirelessly to make a difference",
    icon: Heart,
  },
  {
    image: community5,
    title: "Transforming Communities",
    subtitle: "Building hope through compassion and collective action",
    icon: Home,
  },
];

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Images with Ken Burns effect */}
      <AnimatePresence mode="wait">
        {heroSlides.map((slide, index) =>
          index === currentSlide ? (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0"
            >
              <motion.img
                src={slide.image.src}
                alt={slide.title}
                className="w-full h-full object-cover"
                animate={{ scale: 1.1 }}
                transition={{ duration: 10, ease: "linear" }}
              />
            </motion.div>
          ) : null
        )}
      </AnimatePresence>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-transparent to-primary/40" />

      {/* Content */}
      <div className="relative h-full container-custom flex items-center">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8 }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 mb-6"
              >
                {(() => {
                  const Icon = heroSlides[currentSlide].icon;
                  return <Icon size={18} className="text-secondary" />;
                })()}
                <span className="text-primary-foreground text-sm font-medium">
                  COHAAF - Since 2022
                </span>
              </motion.div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
                {heroSlides[currentSlide].title}
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-xl">
                {heroSlides[currentSlide].subtitle}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <Link href="/campaigns">
                  <Button variant="hero" size="xl">
                    Our Campaigns
                    <ArrowRight size={20} />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="hero-outline" size="xl">
                    Learn More
                  </Button>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Indicators */}
          <div className="flex gap-3 mt-12">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === currentSlide
                    ? "w-12 bg-secondary"
                    : "w-4 bg-primary-foreground/30 hover:bg-primary-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-0 left-0 right-0 bg-primary-foreground/10 backdrop-blur-md border-t border-primary-foreground/10"
      >
        <div className="container-custom py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "500+", label: "Children Helped" },
              { value: "50+", label: "Communities Reached" },
              { value: "100+", label: "Volunteers" },
              { value: "₦10M+", label: "Funds Raised" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl md:text-3xl font-bold text-secondary">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-foreground/70">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
