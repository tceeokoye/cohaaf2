"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Calendar } from "lucide-react";
import campaignEducation from "@/assets/campaign-education.jpg";
import campaignWater from "@/assets/campaign-water.jpg";
import campaignHealth from "@/assets/campaign-health.jpg";

const campaigns = [
  {
    id: 1,
    image: campaignEducation,
    title: "Education for All",
    description:
      "Providing quality education and school supplies to children in rural communities.",
    raised: 2500000,
    goal: 5000000,
    deadline: "March 2025",
  },
  {
    id: 2,
    image: campaignWater,
    title: "Clean Water Initiative",
    description:
      "Building wells and water systems to provide clean drinking water to villages.",
    raised: 3200000,
    goal: 4000000,
    deadline: "February 2025",
  },
  {
    id: 3,
    image: campaignHealth,
    title: "Healthcare Outreach",
    description:
      "Free medical checkups and treatment for underserved communities.",
    raised: 1800000,
    goal: 3000000,
    deadline: "April 2025",
  },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(amount);

// Determine initial slide direction for each card
const getInitialOffset = (index: number) => {
  if (index % 3 === 0) return { x: -100, y: 0 }; // from left
  if (index % 3 === 1) return { x: 100, y: 0 }; // from right
  return { x: 0, y: 50 }; // from bottom
};

export const FeaturedCampaigns = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="section-padding">
      <div className="container-custom" ref={containerRef}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Active Campaigns
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Make a Difference <span className="text-gradient">Today</span>
            </h2>
          </div>
          <Link href="/campaigns">
            <Button variant="outline" className="group">
              View All Campaigns
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Button>
          </Link>
        </motion.div>

        {/* Campaign Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((campaign, index) => {
            const initialOffset = getInitialOffset(index);

            return (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, ...initialOffset }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  mass: 0.5,
                  delay: index * 0.2,
                }}
                className="group bg-card rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-105"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <motion.img
                    src={campaign.image.src}
                    alt={campaign.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 text-primary-foreground text-sm">
                    <Calendar size={14} />
                    <span>{campaign.deadline}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {campaign.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
                    {campaign.description}
                  </p>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-foreground">
                        {formatCurrency(campaign.raised)}
                      </span>
                      <span className="text-muted-foreground">
                        of {formatCurrency(campaign.goal)}
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{
                          width: `${(campaign.raised / campaign.goal) * 100}%`,
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full bg-gradient-to-r from-accent to-secondary rounded-full"
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Target size={16} className="text-accent" />
                      <span>
                        {Math.round((campaign.raised / campaign.goal) * 100)}%
                        funded
                      </span>
                    </div>
                    <Link href="/contact">
                      <Button variant="warm" size="sm">
                        Donate
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
