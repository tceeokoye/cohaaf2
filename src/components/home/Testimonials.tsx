"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Amara Okonkwo",
    role: "Community Leader, Woji",
    content: "COHAAF has been a blessing to our community. They built a water well that now serves over 200 families. Our children no longer have to walk miles for clean water.",
    avatar: "AO",
  },
  {
    id: 2,
    name: "Chief Emmanuel Nwachukwu",
    role: "Village Head, Eleme",
    content: "The dedication of COHAAF volunteers is remarkable. They came to our village and not only provided medical care but also built a community health center.",
    avatar: "EN",
  },
  {
    id: 3,
    name: "Mrs. Grace Adebayo",
    role: "Widow, Port Harcourt",
    content: "After my husband passed, I didn't know how to survive with my three children. COHAAF provided us with food, shelter, and helped me start a small business.",
    avatar: "GA",
  },
  {
    id: 4,
    name: "Dr. Chisom Eze",
    role: "Volunteer Doctor",
    content: "Being part of COHAAF's medical outreach has been the most fulfilling experience. We've treated thousands of patients who otherwise couldn't afford healthcare.",
    avatar: "CE",
  },
];

export const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Stories of <span className="text-gradient">Hope</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-2xl p-8 md:p-12 shadow-soft relative"
              >
                <Quote className="absolute top-8 left-8 w-12 h-12 text-secondary/20" />
                
                <div className="relative z-10">
                  <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8 italic">
                    "{testimonials[current].content}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground font-semibold">
                      {testimonials[current].avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">
                        {testimonials[current].name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonials[current].role}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="p-3 rounded-full bg-card shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <ChevronLeft size={20} className="text-foreground" />
              </button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      index === current
                        ? "w-8 bg-secondary"
                        : "bg-border hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="p-3 rounded-full bg-card shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <ChevronRight size={20} className="text-foreground" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
