"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Users, Home, Package } from "lucide-react";
import CountUp from "react-countup";
import outreach1 from "@/assets/outreach-1.jpg";
import community2 from "@/assets/community-2.jpg";
import teamPhoto1 from "@/assets/team-photo-1.jpg";
import community5 from "@/assets/community-5.jpg";

const heroSlides = [
  { image: outreach1, title: "Food Aid for Communities", subtitle: "Distributing essential supplies to families in need across Nigeria", icon: Package, style: "morph" },
  { image: community2, title: "Caring for Our Elders", subtitle: "Providing dignity and support to the elderly in our communities", icon: Users, style: "bricks" },
  { image: teamPhoto1, title: "Dedicated Volunteers", subtitle: "Our team working tirelessly to make a difference", icon: Heart, style: "wipe" },
  { image: community5, title: "Transforming Communities", subtitle: "Building hope through compassion and collective action", icon: Home, style: "zoom" },
];

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showStats, setShowStats] = useState(false);
  const reduceMotion = useReducedMotion();

  const slide = heroSlides[currentSlide];

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length), 6500);
    return () => clearInterval(timer);
  }, []);

  // Sync stats with brick animation
  useEffect(() => {
    if (slide.style === "bricks") {
      const timer = setTimeout(() => setShowStats(true), 15 * 0.08 * 1000 + 1000);
      return () => clearTimeout(timer);
    } else {
      setShowStats(true);
    }
  }, [currentSlide, slide.style]);

  return (
    <section id="hero" className="relative h-screen overflow-hidden">
      <AnimatePresence initial={false} mode="sync">
        <motion.div key={currentSlide} className="absolute inset-0">
          {/* MORPH */}
          {slide.style === "morph" && (
            <motion.div className="absolute inset-0 overflow-hidden"
              initial={{ scale: 0.35, borderRadius: "50%" }}
              animate={{ scale: 1.1, borderRadius: "0%" }}
              transition={{ duration: 2.2, ease: "easeOut" }}>
              <motion.img src={slide.image.src} alt={slide.title} className="w-full h-full object-cover"
                animate={reduceMotion ? {} : { scale: [1.05, 1.15] }}
                transition={{ duration: 10, ease: "linear" }} />
            </motion.div>
          )}

          {/* BRICKS */}
          {slide.style === "bricks" && !reduceMotion && window.innerWidth > 768 && (
            <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-5">
              {[...Array(15)].map((_, i) => {
                const cols = 5, rows = 3;
                const x = i % cols, y = Math.floor(i / cols);
                const directions = [
                  { x: -200, y: 0 }, { x: 200, y: 0 }, { x: 0, y: -200 },
                  { x: 0, y: 200 }, { x: -150, y: -150 }, { x: 150, y: 150 }
                ];
                const from = directions[i % directions.length];
                return (
                  <motion.div key={i} className="relative overflow-hidden"
                    initial={{ opacity: 0, x: from.x, y: from.y, scale: 0.8 }}
                    animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    transition={{ delay: i * 0.08, duration: 1.1, ease: "easeOut" }}
                    style={{ backgroundImage: `url(${slide.image.src})`, backgroundSize: `${cols*100}% ${rows*100}%`, backgroundPosition: `${(x/(cols-1))*100}% ${(y/(rows-1))*100}%` }}
                  />
                );
              })}
            </div>
          )}

          {/* WIPE */}
          {slide.style === "wipe" && (
            <motion.div className="absolute inset-0 overflow-hidden"
              initial={{ clipPath: "polygon(0 0,0 0,0 100%,0 100%)" }}
              animate={{ clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)" }}
              transition={{ duration: 1.4, ease: "easeInOut" }}>
              <motion.img src={slide.image.src} className="w-full h-full object-cover"
                alt={slide.title} animate={{ scale: 1.08 }} transition={{ duration: 8 }} />
            </motion.div>
          )}

          {/* ZOOM */}
          {slide.style === "zoom" && (
            <motion.img src={slide.image.src} className="w-full h-full object-cover"
              alt={slide.title} initial={{ scale: 1.25 }} animate={{ scale: 1.05 }}
              transition={{ duration: 6, ease: "easeOut" }} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* LIVING GRADIENT */}
      <motion.div className="absolute inset-0 bg-gradient-to-b from-primary/75 via-primary/45 to-primary/85"
        animate={{ opacity: [0.85,1,0.85] }} transition={{ duration: 6, repeat: Infinity }} />

      {/* CONTENT */}
      <div className="relative h-full container-custom flex items-center px-6 md:px-0">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div key={currentSlide} initial={{ opacity:0, y:50 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-30 }} transition={{ duration:0.9, ease:"easeOut" }}>
              <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ delay:0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/20 mb-6 shadow-xl">
                {(() => { const Icon = slide.icon; return <Icon size={18} className="text-secondary" /> })()}
                <span className="text-primary-foreground text-sm font-medium">COHAAF — Since 2022</span>
              </motion.div>

              <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.3}}
                className="text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
                {slide.title}
              </motion.h1>

              <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.45}}
                className="text-lg md:text-xl text-primary-foreground/90 mb-10 max-w-xl">
                {slide.subtitle}
              </motion.p>

              <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.6}} className="flex flex-wrap gap-4 mb-40 md:mb-0">
                <Link href="/campaigns"><motion.div whileHover={{y:-4, scale:1.05}} whileTap={{scale:0.96}}>
                  <Button variant="hero" size="xl">Our Campaigns <ArrowRight size={20}/></Button>
                </motion.div></Link>
                <Link href="/about"><motion.div whileHover={{y:-3}} whileTap={{scale:0.96}}>
                  <Button variant="hero-outline" size="xl">Learn More</Button>
                </motion.div></Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* HERO FOOTER / STATS */}
      {showStats && (
        <motion.div initial={{y:80, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:1,duration:0.9,ease:"easeOut"}} className="absolute bottom-0 left-0 right-0 z-10">
          <div className="bg-primary-foreground/10 backdrop-blur-xl border-t border-primary-foreground/20">
            <div className="container-custom py-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {[
                  { value: 500, label: "Children Helped" },
                  { value: 50, label: "Communities Reached" },
                  { value: 100, label: "Volunteers" },
                  { value: 10000000, label: "Funds Raised", prefix: "₦", suffix: "+" }
                ].map((stat, index) => (
                  <motion.div key={stat.label} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
                    transition={{delay: 1.2+index*0.15,duration:0.6,ease:"easeOut"}} className="flex flex-col items-center">
                    <span className="text-2xl md:text-3xl font-bold text-secondary">
                      <CountUp end={stat.value} duration={2.5} separator="," prefix={stat.prefix||""} suffix={stat.suffix||""} />
                    </span>
                    <span className="text-sm md:text-base text-primary-foreground/80">{stat.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

    </section>
  );
};
