"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, Users, ArrowRight, Filter } from "lucide-react";
import Link from "next/link";
import { Campaign } from "@/types/global";
import DonateModal from "./user/payment-modal";

export default function CampaignsClient({
  initialCampaigns,
  initialCategories,
}: {
  initialCampaigns: Campaign[];
  initialCategories: string[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<{
    id: string;
    title: string;
  } | null>(null);

  const categories = ["All", ...initialCategories]; // Ensure "All" is included

  const filteredCampaigns =
    selectedCategory === "All"
      ? initialCampaigns
      : initialCampaigns.filter((c) => c.category === selectedCategory);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(amount);

  return (
    <>
      {/* Category Filter */}


      <div className="sticky overflow-x-hidden w-full top-[64px] z-40 bg-background/95 px-10 flex  md:-mx-6  border-b border-border mb-10">
        <section className=" border-b w-full overflow-x-auto border-border  ">
          <div className="flex py-6 items-center gap-2 overflow-x-auto md:overflow-x-hidden">
            {categories.map((cat) => (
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
        </section>
      </div>

      <AnimatePresence>
        {filteredCampaigns.length === 0 ? (
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="col-span-full text-center text-muted-foreground  py-20 text-lg font-medium"
          >
            {selectedCategory === "All"
              ? "No campaigns available at the moment."
              : `No campaigns found for "${selectedCategory}" category.`}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCampaigns.map((campaign, index) => (
              <motion.div
                key={campaign._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group overflow-hidden rounded-xl bg-card border hover:shadow-lg transition-all duration-300"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={campaign.imageUrl}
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
                      <span className="text-primary-foreground text-lg font-bold">
                        Completed
                      </span>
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

                  {campaign.status === "inprogress" && (
                    <div className="mb-4">
                      <div className="flex justify-between text-xs font-medium text-muted-foreground mb-2">
                        <span>{formatCurrency(campaign.amount)}</span>
                        <span>{formatCurrency(campaign.donatedAmount)}</span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all"
                          style={{
                            width: `${
                              (campaign.donatedAmount / campaign.amount) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar size={16} />
                      <span>{campaign.endDate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users size={16} />
                      <span>{campaign.volunteers} volunteers</span>
                    </div>
                  </div>

                  {campaign.status === "completed" ? (
                    <Link href="/contact" className="w-full">
                      <Button variant="outline" size="sm" className="w-full">
                        Learn More
                        <ArrowRight size={16} />
                      </Button>
                    </Link>
                  ) : (
                    <Button
                      onClick={() => {
                        setSelectedCampaign({
                          id: campaign._id,
                          title: campaign.title,
                        });
                        setIsModalOpen(true);
                      }}
                      variant="warm"
                      size="sm"
                      className="w-full"
                    >
                      Donate
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {selectedCampaign && (
        <DonateModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          campaignId={selectedCampaign.id}
          campaignTitle={selectedCampaign.title}
        />
      )}
    </>
  );
}
