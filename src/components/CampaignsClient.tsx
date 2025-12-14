"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Target, Calendar, Users, ArrowRight, Filter } from "lucide-react";
import Link from "next/link";

type Campaign = {
  id: number;
  image: string; // image.src
  title: string;
  category: string;
  description: string;
  raised: number;
  goal: number;
  deadline: string;
  volunteers: number;
  status: string;
};

export default function CampaignsClient({
  initialCampaigns,
  initialCategories,
}: {
  initialCampaigns: Campaign[];
  initialCategories: string[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredCampaigns =
    selectedCategory === "All"
      ? initialCampaigns
      : initialCampaigns.filter((c) => c.category === selectedCategory);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <>
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {initialCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/70"
            }`}
          >
            <div className="flex items-center gap-2">
              {cat === "All" && <Filter size={16} />}
              {cat}
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCampaigns.map((campaign, index) => (
          <motion.div
            key={campaign.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group overflow-hidden rounded-xl bg-card border hover:shadow-lg transition-all duration-300"
          >
            <div className="relative overflow-hidden h-48">
              <img
                src={campaign.image}
                alt={campaign.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold">
                  {campaign.category}
                </span>
              </div>
              {campaign.status === "completed" && (
                <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
                  <span className="text-primary-foreground text-lg font-bold">Completed</span>
                </div>
              )}
            </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {campaign.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {campaign.description}
              </p>

              {campaign.status === "active" && (
                <>
                  <div className="mb-4">
                    <div className="flex justify-between text-xs font-medium text-muted-foreground mb-2">
                      <span>{formatCurrency(campaign.raised)}</span>
                      <span>{formatCurrency(campaign.goal)}</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{
                          width: `${(campaign.raised / campaign.goal) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="flex flex-col gap-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar size={16} />
                  <span>{campaign.deadline}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users size={16} />
                  <span>{campaign.volunteers} volunteers</span>
                </div>
              </div>

              <Link href={`/campaigns/${campaign.id}`} className="w-full">
                <Button variant="outline" size="sm" className="w-full">
                  Learn More
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}
