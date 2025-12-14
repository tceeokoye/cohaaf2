import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart, ArrowRight } from "lucide-react";
import team from "@/assets/team.jpg";

export const CTA = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
        <div className="absolute inset-0">
        <img
          src={team.src}
          alt="COHAAF Team"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
      </div>

      <div className="container-custom relative">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-6"
            >
              <Heart className="w-8 h-8 text-secondary" />
            </motion.div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
              Join Us in Building a Better Tomorrow
            </h2>
            
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl">
              Your support can transform lives. Whether through donations, volunteering, or spreading awareness, every action counts in our mission to bring hope to communities across Africa.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <Button variant="hero" size="xl">
                  Donate Now
                  <Heart size={20} />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="hero-outline" size="xl">
                  Become a Volunteer
                  <ArrowRight size={20} />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
