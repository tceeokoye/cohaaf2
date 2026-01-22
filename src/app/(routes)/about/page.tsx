"use client";

import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Heart, Users, Target, Award, MapPin, Calendar, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import teamPhoto1 from "@/assets/team-photo-3.jpg";
import teamPhoto2 from "@/assets/team-photo-2.jpg";
import teamPhoto4 from "@/assets/founder.jpeg";
import teamPhoto3 from "@/assets/team-photo-3.jpg";
import heroAbout from "@/assets/outreach-2.jpg";
import event1 from "@/assets/event-1.jpg";
import event9 from "@/assets/event-9.jpg";

const values = [
  { icon: Heart, title: "Compassion", description: "We act with love and empathy for all those we serve." },
  { icon: Users, title: "Community", description: "We believe in the power of people coming together." },
  { icon: Target, title: "Impact", description: "We focus on creating lasting, meaningful change." },
  { icon: Award, title: "Integrity", description: "We operate with transparency and accountability." },
];

const milestones = [
  { year: "2022", title: "Foundation Established", description: "COHAAF was officially registered with the Corporate Affairs Commission." },
  { year: "2022", title: "First Project", description: "Launched our first community water project in Woji." },
  { year: "2023", title: "Healthcare Outreach", description: "Started medical outreach programs serving 1000+ patients." },
  { year: "2024", title: "Education Initiative", description: "Built our first community learning center." },
];

export default function About() {
  return (
    <Layout className="overflow-x-hidden" >
      {/* Hero Section */}
      <PageHero
        images={[heroAbout, event1, event9]}
        badge="About COHAAF"
        title="Our Story of Hope and Transformation"
        subtitle="Since 2022, we've been dedicated to building a better future for vulnerable communities across Nigeria."
      />

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Chizaram Ogazi Hope and Aid Foundation
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                COHAAF is a not-for-profit and non-political organisation registered with the Corporate Affairs Commission of Nigeria (Registration No: 175293). We are committed to improving the lives of orphaned children, elderly people, widows, and vulnerable communities across Nigeria.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our mission encompasses building orphanage homes, caring for the elderly, supporting widows, developing rural infrastructure, protecting abused children, and providing legal aid to those who cannot afford it.
              </p>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-secondary" />
                  <span className="text-muted-foreground">Port Harcourt, Nigeria</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-secondary" />
                  <span className="text-muted-foreground">Est. March 2022</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img src={teamPhoto1.src} alt="COHAAF Team" className="rounded-2xl shadow-xl w-full" />
              <div className="absolute -bottom-6 -right-6 bg-card rounded-xl p-6 shadow-lg">
                <div className="text-4xl font-bold text-primary">175293</div>
                <div className="text-sm text-muted-foreground">CAC Registration</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              What Drives Us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mx-auto mb-4">
                  <value.icon size={28} className="text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Gallery */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-4">
              Our Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Meet the People Behind COHAAF
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[teamPhoto1, teamPhoto4, teamPhoto2].map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative group overflow-hidden rounded-2xl"
              >
                <img
                  src={img.src}
                  alt={`Team photo ${index + 1}`}
                  className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-4">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Milestones
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold text-sm">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="text-lg font-semibold text-foreground mb-1">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Join us in our mission to bring hope and transformation to communities across Africa.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button variant="hero" size="lg">
                  Get Involved
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/campaigns">
                <Button variant="hero-outline" size="lg">
                  View Our Work
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
